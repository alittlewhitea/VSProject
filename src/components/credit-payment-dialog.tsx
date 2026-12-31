"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CREDIT_PACKS, cheapestCreditUsageCapacity, formatUsd, type CreditPack, type CreditPaymentProvider } from "../lib/billing";
import { trackEvent, trackPurchaseEvent } from "../lib/analytics";
import { getPayPalWalletConfig, mountPayPalWallets, type WalletController, type WalletStatus, type WalletReceipt, type Wallet, type WalletCallbacks } from "../lib/paypal-wallets-client";
import { DODO_CHECKOUT_SUSPENDED } from "../lib/payment-release";
import { PayPalCardPayment } from "./paypal-card-payment";
import { CreditShopIcon } from "./credit-shop-icon";
import styles from "./credit-shop.module.css";
type PaymentCallbacks = Omit<Required<WalletCallbacks>, "createOrder"> & { createOrder: (method: Wallet | "card") => Promise<string> };
type Translate=(key:string,values?:Record<string,string|number>)=>string;
const PENDING_KEY="dreamface_wallet_pending_order";
type Pending={orderId:string;packId:string};
export default function CreditPaymentDialog({pack,accessToken,t,loadingPack,message,onCheckout,onClose,onContinueAction,continueLabel,balance=null,appearance="default"}:{
  pack:CreditPack;accessToken:string;t:Translate;loadingPack:string|null;message?:string;
  balance?:number|null;
  appearance?:"default"|"studio";
  onCheckout:(id:string,provider:CreditPaymentProvider)=>void|Promise<void>;onClose:()=>void;
  onContinueAction?:()=>void;continueLabel?:string;
}) {
  const dialog=useRef<HTMLDivElement>(null),apple=useRef<HTMLDivElement>(null),google=useRef<HTMLDivElement>(null);
  const [walletBusy,setWalletBusy]=useState(false);
  const [walletStates,setWalletStates]=useState<Record<Wallet,WalletStatus>>({applepay:"loading",googlepay:"loading"});
  const [walletAttempt,setWalletAttempt]=useState(0);
  const walletController=useRef<WalletController|null>(null);
  const [dodoAvailable,setDodoAvailable]=useState(false),[error,setError]=useState(false),[redirectAttempted,setRedirectAttempted]=useState(false);
  const [cardOpen,setCardOpen]=useState(false);
  const [paid,setPaid]=useState<WalletReceipt|null>(null),[pending,setPending]=useState<Pending|null>(null);
  const operation=useRef(false),pendingRef=useRef<Pending|null>(null),alive=useRef(true);
  const lastMethodRef=useRef<"card"|"applepay"|"googlepay"|"paypal"|"dodo"|null>(null);
  const orderCreatedRef=useRef(false);
  const completedRef=useRef(false);
  const busy=walletBusy||Boolean(loadingPack);
  const stateRef=useRef({busy,onClose});stateRef.current={busy,onClose};
  const displayPack=CREDIT_PACKS.find(item=>item.id===(paid?.packId||pending?.packId))||pack;
  // Freeze the quoted starting balance. A verified purchase triggers a balance
  // refresh in the parent; adding credits to that refreshed value would double it.
  const startingBalance=useRef(balance);
  if(startingBalance.current===null&&!paid&&balance!==null)startingBalance.current=balance;
  const starter=CREDIT_PACKS.find(item=>item.id==="starter")!;
  const discount=Math.max(0,Math.floor((1-(displayPack.amountCents/displayPack.credits)/(starter.amountCents/starter.credits))*100));
  const quotedBalance=(pending?.packId||paid?.packId||pack.id)!==pack.id?null:startingBalance.current;
  const orderCredits=paid?.credits??displayPack.credits;
  const orderCapacity=typeof cheapestCreditUsageCapacity==="function"?cheapestCreditUsageCapacity(orderCredits):{images:orderCredits,videos:Math.floor(orderCredits/15),voiceovers:orderCredits};
  async function post(path:string,body:unknown) {
    const response=await fetch(path,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${accessToken}`},body:JSON.stringify(body),signal:AbortSignal.timeout(45000)});
    const payload=await response.json().catch(()=>null);
    if(!response.ok)throw Object.assign(new Error("Payment not confirmed"),{status:response.status,code:payload?.code});
    return payload;
  }
  function remember(value:Pending) {
    pendingRef.current=value;if(alive.current)setPending(value);
    try{window.sessionStorage.setItem(PENDING_KEY,JSON.stringify(value));}catch{/* optional recovery storage */}
  }
  function complete(receipt:WalletReceipt) {
    if(!receipt.completed||!receipt.transactionId)throw new Error("Payment not confirmed");
    completedRef.current=true;
    pendingRef.current=null;
    try{window.sessionStorage.removeItem(PENDING_KEY);}catch{/* optional storage */}
    if(alive.current){setPending(null);setPaid(receipt);setError(false);}
    // Redirect checkout uses the PayPal order ID as its analytics transaction ID.
    const trackingKey=`dreamface_wallet_purchase:${receipt.orderId}`;
    let tracked=false;try{tracked=window.sessionStorage.getItem(trackingKey)==="1";}catch{/* optional storage */}
    if(!tracked){
      try{
        trackEvent("checkout_success",{pack_id:receipt.packId,credits:receipt.credits,amount_cents:receipt.amountCents,payment_provider:"paypal"},accessToken);
        trackPurchaseEvent({transaction_id:receipt.orderId,value:receipt.amountCents/100,currency:receipt.currency,payment_provider:"paypal",items:[{item_id:receipt.packId,item_name:CREDIT_PACKS.find(item=>item.id===receipt.packId)?.name||receipt.packId,item_category:"credit_pack",price:receipt.amountCents/100,quantity:1}]},accessToken);
        window.sessionStorage.setItem(trackingKey,"1");
      }catch{/* Analytics cannot change a successful payment. */}
    }
    window.dispatchEvent(new Event("dreamface:credits-updated"));
  }
  const callbacks=useRef<PaymentCallbacks>({canStart:()=>true,createOrder:async(_wallet:Wallet|"card")=>"",capture:async(_id:string)=>({} as WalletReceipt),onBusy:(_busy:boolean)=>{},onAuthorized:(_id:string)=>{},onSuccess:(_receipt:WalletReceipt)=>{},onError:()=>{}});
  callbacks.current={
    canStart:()=>!operation.current&&!pendingRef.current&&!paid&&!loadingPack,
    createOrder:async(wallet)=>{
      if(pendingRef.current)throw new Error("Confirm the previous payment first");
      lastMethodRef.current=wallet;
      const order=await post("/api/billing/paypal/wallet-orders",{packId:pack.id,wallet,expectedAmountCents:pack.amountCents,expectedCredits:pack.credits});
      if(typeof order?.orderId!=="string"||order.amountCents!==pack.amountCents||order.credits!==pack.credits||order.currency!=="USD")throw new Error("Invalid order quote");
      orderCreatedRef.current=true;
      trackEvent("checkout_started",{pack_id:pack.id,payment_provider:"paypal",payment_method:wallet,wallet,credits:pack.credits,amount_cents:pack.amountCents},accessToken);
      return order.orderId;
    },
    capture:async(orderId)=>{
      try { return await post("/api/billing/paypal/capture",{orderId}); }
      catch (failure) {
        const failureCode=(failure as {code?:string}).code||"capture_failed";
        trackEvent("checkout_failed",{pack_id:pack.id,payment_provider:"paypal",payment_method:lastMethodRef.current||"wallet",stage:"capture",error_code:failureCode,amount_cents:pack.amountCents},accessToken);
        // The server explicitly refused to capture this order. An uncertain
        // capture still keeps recovery locked to its existing order below.
        if (failureCode === "paypal_authentication_failed") {
          pendingRef.current=null;
          try{window.sessionStorage.removeItem(PENDING_KEY);}catch{/* optional storage */}
          if(alive.current)setPending(null);
        }
        throw failure;
      }
    },
    onBusy:value=>{operation.current=value;if(alive.current){setWalletBusy(value);if(value){setError(false);setRedirectAttempted(false);}}},
    onAuthorized:orderId=>remember({orderId,packId:pack.id}),
    onSuccess:receipt=>complete(receipt),
    onError:()=>{
      trackEvent("checkout_failed",{pack_id:pack.id,payment_provider:"paypal",payment_method:lastMethodRef.current||"wallet",stage:"client_sdk",amount_cents:pack.amountCents},accessToken);
      if(alive.current)setError(true);
    }
  };
  useEffect(()=>{
    alive.current=true;
    const previous=document.activeElement as HTMLElement|null,overflow=document.body.style.overflow;
    document.body.style.overflow="hidden";dialog.current?.focus();
    try {
      const saved=JSON.parse(window.sessionStorage.getItem(PENDING_KEY)||"null");
      if(saved&&/^[A-Z0-9-]{6,64}$/i.test(saved.orderId)&&CREDIT_PACKS.some(item=>item.id===saved.packId)){pendingRef.current=saved;setPending(saved);}
    }catch{/* ignore corrupt or unavailable optional storage */}
    const keydown=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){event.stopImmediatePropagation();if(!stateRef.current.busy)stateRef.current.onClose();}
      if(event.key!=="Tab")return;
      const items=dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled),input:not(:disabled),select:not(:disabled),iframe,a[href],apple-pay-button,[tabindex="0"]');
      if(!items?.length){event.preventDefault();return;}
      const visible=Array.from(items).filter(item=>!item.closest('[inert]')&&item.getClientRects().length);
      const first=visible[0],last=visible[visible.length-1];
      if(!first){event.preventDefault();return;}
      if(event.shiftKey&&(document.activeElement===first||document.activeElement===dialog.current)){event.preventDefault();last.focus();}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    };
    document.addEventListener("keydown",keydown,true);
    return ()=>{
      if(orderCreatedRef.current&&!completedRef.current){
        trackEvent("checkout_abandoned",{pack_id:pack.id,payment_provider:"paypal",payment_method:lastMethodRef.current||"unknown",had_pending_auth:Boolean(pendingRef.current),amount_cents:pack.amountCents},accessToken);
      }
      alive.current=false;document.body.style.overflow=overflow;document.removeEventListener("keydown",keydown,true);if(previous?.isConnected)previous.focus();
    };
  },[]);
  useEffect(()=>{
    let cancelled=false;
    walletController.current=null;
    setWalletStates({applepay:"loading",googlepay:"loading"});
    const sdkAbort=new AbortController();
    const signal=AbortSignal.timeout(15000);
    if(!DODO_CHECKOUT_SUSPENDED) void fetch("/api/billing/payment-methods",{signal}).then(response=>response.json()).then(data=>{if(!cancelled)setDodoAvailable(Array.isArray(data.providers)&&data.providers.includes("dodo"));}).catch(()=>undefined);
    void (async()=>{
      try {
        const config=await getPayPalWalletConfig(walletAttempt>0);
        if(cancelled||!apple.current||!google.current)return;
        const controller=await mountPayPalWallets(config,{amountCents:pack.amountCents,appleContainer:apple.current,googleContainer:google.current,signal:sdkAbort.signal,
          onController:value=>{if(cancelled)value.destroy();else walletController.current=value;},
          onStatus:(wallet,status)=>{if(!cancelled)setWalletStates(current=>({...current,[wallet]:status}));},callbacks:{
          canStart:()=>callbacks.current.canStart(),createOrder:wallet=>callbacks.current.createOrder(wallet),capture:id=>callbacks.current.capture(id),onBusy:value=>callbacks.current.onBusy(value),onAuthorized:id=>callbacks.current.onAuthorized(id),onSuccess:receipt=>callbacks.current.onSuccess(receipt),onError:()=>callbacks.current.onError()
        }});
        if(cancelled)controller.destroy();
      }catch{if(!cancelled)setWalletStates({applepay:"error",googlepay:"error"});}
    })();
    return ()=>{cancelled=true;sdkAbort.abort();walletController.current?.destroy();};
  },[pack.id,accessToken,walletAttempt]);
  function retryWallet(wallet:Wallet) {
    if(operation.current||busy||pendingRef.current||paid)return;
    if(walletController.current)void walletController.current.retry(wallet);
    else setWalletAttempt(value=>value+1);
  }
  async function retry() {
    if(operation.current||!pendingRef.current)return;
    operation.current=true;setWalletBusy(true);setError(false);
    try{complete(await post("/api/billing/paypal/capture",{orderId:pendingRef.current.orderId}));}
    catch(failure){
      if((failure as {status?:number}).status===404){pendingRef.current=null;setPending(null);try{window.sessionStorage.removeItem(PENDING_KEY);}catch{/* optional storage */}}
      setError(true);
    }
    finally{operation.current=false;if(alive.current)setWalletBusy(false);}
  }
  async function redirect(provider:CreditPaymentProvider) {
    if(provider==="dodo"&&DODO_CHECKOUT_SUSPENDED)return;
    if(operation.current||busy||pendingRef.current||paid)return;
    operation.current=true;setRedirectAttempted(true);setError(false);
    try{await onCheckout(pack.id,provider);}catch{setError(true);}finally{operation.current=false;}
  }
  const disabled=busy||Boolean(pending)||Boolean(paid);
  return createPortal(
    <div data-credit-payment-dialog className={appearance==="studio"?`${styles.paymentBackdrop} ${styles.studioTheme}`:styles.paymentBackdrop} onClick={event=>{event.stopPropagation();if(event.target===event.currentTarget&&!busy)onClose();}}>
      <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="credit-payment-title" tabIndex={-1} className={styles.payment}>
        <button type="button" data-credit-payment-close aria-label={t("creditShop.backToPacks")} disabled={busy} onClick={onClose} className={styles.close}>×</button>
        <p className={styles.paymentEyebrow}><CreditShopIcon name="lock" />{t("creditShop.instantCheckout")}</p>
        <h2 id="credit-payment-title" className={styles.paymentTitle}>{displayPack.name}</h2>
        <div className={styles.order} data-credit-order-summary>
          <div className={styles.orderRow}><span>{t("creditShop.creditsAdded")}</span><strong data-order-credits>+{(paid?.credits??displayPack.credits).toLocaleString()} {t("creditShop.credits")}</strong></div>
          <div className={styles.orderRow}><span>{t("creditShop.newBalance")}</span><strong data-order-balance>{quotedBalance === null ? "—" : `${(quotedBalance + (paid?.credits??displayPack.credits)).toLocaleString()} ${t("creditShop.credits")}`}</strong></div>
          <div className={`${styles.orderRow} ${styles.orderDiscount}`}><span>{t("creditShop.discountTier")}</span><strong>{discount>0?t("creditShop.savings",{percent:discount}):t("creditShop.standardRate")}</strong></div>
          <div className={styles.orderCapacity}>
            <span><CreditShopIcon name="image" />{orderCapacity.images.toLocaleString()}</span>
            <span><CreditShopIcon name="video" />{orderCapacity.videos.toLocaleString()}</span>
            <span><CreditShopIcon name="audio" />{orderCapacity.voiceovers.toLocaleString()}</span>
          </div>
          <div className={`${styles.orderRow} ${styles.orderTotal}`}><span>{t("creditShop.dueToday")}</span><strong data-order-total>{formatUsd(paid?.amountCents??displayPack.amountCents)} <small>USD</small></strong></div>
        </div>
        {paid ? <div>
          <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">{t("creditShop.paid")}</p>
          {onContinueAction ? <button type="button" data-payment-continue onClick={onContinueAction} className={styles.paymentContinueBtn}>{continueLabel || t("creditShop.backToPacks")}<CreditShopIcon name="arrow" /></button> : null}
        </div> : <>
          {!cardOpen ? <p className={styles.methodLabel}>{t("creditShop.chooseMethod")}</p> : null}
          <div className="grid gap-2.5">
            <PayPalCardPayment key={pack.id} amountCents={pack.amountCents} open={cardOpen} onOpenChange={open => {
              setCardOpen(open);
              setError(false);
              setRedirectAttempted(false);
            }} disabled={disabled} t={t} callbacks={{
              canStart:()=>callbacks.current.canStart(),createOrder:()=>callbacks.current.createOrder("card"),capture:id=>callbacks.current.capture(id),
              onBusy:value=>callbacks.current.onBusy(value),onAuthorized:id=>callbacks.current.onAuthorized(id),onSuccess:receipt=>callbacks.current.onSuccess(receipt),onError:()=>callbacks.current.onError(),onInvalid:()=>{}
            }} />
            <div data-alternative-payments hidden={cardOpen} inert={cardOpen || undefined} className={styles.alternativeMethods}>
              <div inert={disabled || undefined} hidden={walletStates.applepay === "unavailable" && walletStates.googlepay === "unavailable"} className={`${styles.walletMethods} ${disabled ? "pointer-events-none opacity-50" : ""}`}>
                {(["applepay", "googlepay"] as const).map(wallet => {
                  const name = wallet === "applepay" ? "Apple Pay" : "Google Pay";
                  const status = walletStates[wallet];
                  return (
                    <div key={wallet} data-wallet-slot={wallet} data-wallet-status={status} hidden={status === "unavailable"} className="min-h-12 min-w-0">
                      <div ref={wallet === "applepay" ? apple : google} data-wallet-container={wallet} hidden={status !== "ready"} />
                      {status === "loading" ? <div role="status" className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[var(--checkout-border)] bg-[var(--checkout-surface)] px-4 py-3 text-sm" aria-label={`${name}: ${t("creditShop.walletLoading")}`}>
                        <span className="font-semibold text-[var(--checkout-ink)]">{name}</span>
                        <span className="flex items-center gap-2 text-xs text-[var(--checkout-muted)]"><span className="h-3.5 w-3.5 rounded-full border-2 border-[var(--checkout-border)] border-t-[var(--checkout-accent)] motion-safe:animate-spin" aria-hidden="true" />{t("creditShop.walletPreparing")}</span>
                      </div> : null}
                      {status === "error" ? <div role="status" className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[var(--checkout-border)] bg-[var(--checkout-surface)] px-4 py-2 text-sm">
                        <div><span className="font-semibold text-[var(--checkout-ink)]">{name}</span><p className="text-xs text-[var(--checkout-muted)]">{t("creditShop.walletLoadFailed")}</p></div>
                        <button type="button" data-wallet-load-retry={wallet} onClick={() => retryWallet(wallet)} disabled={disabled} className="min-h-11 shrink-0 px-2 text-xs font-semibold text-[var(--checkout-accent)] disabled:opacity-40">{t("creditShop.walletLoadRetry")}</button>
                      </div> : null}
                    </div>
                  );
                })}
              </div>
              <button type="button" data-payment-provider="paypal" disabled={disabled} onClick={() => void redirect("paypal")} className="min-h-11 rounded-xl bg-[#ffc439] px-4 text-sm font-bold text-[#003087] disabled:opacity-40">PayPal</button>
              {dodoAvailable && !DODO_CHECKOUT_SUSPENDED ? <button type="button" data-payment-provider="dodo" disabled={disabled} onClick={() => void redirect("dodo")} className="min-h-11 rounded-xl bg-[var(--checkout-primary)] px-4 text-sm font-bold text-white disabled:opacity-40">Credit Card</button> : null}
            </div>
          </div>
          {pending?<div role="status" className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900"><p>{t("creditShop.pending")}</p><button type="button" data-wallet-retry disabled={busy} onClick={()=>void retry()} className="mt-3 min-h-11 w-full rounded-lg bg-amber-900 px-3 font-bold text-white disabled:opacity-50">{t("creditShop.retry")}</button></div>:null}
          {busy?<p role="status" className="mt-3 text-sm text-[var(--checkout-accent,#8061b8)]">{t("creditShop.paying")}</p>:null}
          {error||redirectAttempted&&message&&!loadingPack?<div role="alert" className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <p>{redirectAttempted&&message?message:t("creditShop.paymentFailed")}</p>
            {cardOpen&&!pending&&!busy?<button type="button" data-card-switch-method onClick={()=>{setCardOpen(false);setError(false);}} className="mt-2 inline-flex min-h-9 items-center font-semibold underline underline-offset-2">{t("creditShop.chooseMethod")}</button>:null}
          </div>:null}
        </>}
        {paid||pending?<a href="/billing" className="mt-4 inline-block text-sm font-bold text-[var(--checkout-accent,#7554e8)] underline">{t("creditShop.viewBilling")}</a>:null}
        <p className={styles.paymentSecure}><CreditShopIcon name="shield" />{t("creditShop.secureCheckout")}</p>
        <p className={styles.paymentLegal}>
          {t("creditShop.legalNotice")}{" "}
          <a href="/legal/terms" target="_blank" rel="noopener noreferrer">{t("creditShop.terms")}</a>
          {" · "}
          <a href="/legal/refund-policy" target="_blank" rel="noopener noreferrer">{t("creditShop.refundPolicy")}</a>
          {" · "}
          <a href="/legal/privacy-policy" target="_blank" rel="noopener noreferrer">{t("creditShop.privacyPolicy")}</a>
        </p>
      </div>
    </div>,document.body
  );
}
