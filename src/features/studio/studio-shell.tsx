"use client";

import { useCallback, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { AuthLink } from "../../components/auth-link";
import { isRtlLocale } from "../../i18n/routing";
import { StudioHeader } from "./studio-header";
import { StudioHome } from "./studio-home";
import { StudioBottomNavigation, StudioIcon, StudioSidebar } from "./studio-navigation";
import { StudioScrollToBottom } from "./studio-scroll-to-bottom";
import { StudioTaskToast } from "./studio-task-toast";
import "./studio-theme.css";
import { STUDIO_SIGN_IN_URL, providerLabel } from "./studio-workspace-config";
import type { StudioController } from "./use-studio-controller";
import { useStudioDialog } from "./use-studio-dialog";

const StudioBillingModal = dynamic(() => import("./studio-billing-modal").then((module) => module.StudioBillingModal));
const StudioBillingWorkspace = dynamic(() => import("./studio-billing-workspace").then((module) => module.StudioBillingWorkspace));
const StudioAppsWorkspace = dynamic(() => import("./studio-apps-workspace").then((module) => module.StudioAppsWorkspace), {
  loading: () => <div className="min-h-72 animate-pulse rounded-2xl bg-[var(--studio-panel)]" aria-busy="true" />
});
const StudioGuestBanner = dynamic(() => import("./studio-onboarding").then((module) => module.StudioGuestBanner), { ssr: false });
const StudioWelcomeModal = dynamic(() => import("./studio-onboarding").then((module) => module.StudioWelcomeModal), { ssr: false });
const StudioProjects = dynamic(() => import("./studio-projects").then((module) => module.StudioProjects));
const StudioReferrals = dynamic(() => import("./studio-referrals").then((module) => module.StudioReferrals));
const StudioCreationWorkspace = dynamic(() => import("./studio-creation-workspace"), {
  loading: () => <div className="min-h-72 animate-pulse rounded-2xl bg-[var(--studio-panel)]" aria-busy="true" />
});
const StudioAssistant = dynamic(() => import("./studio-assistant-preview").then((module) => module.StudioAssistantPreview), { ssr: false });

function StudioPreviewLightbox({
  media,
  closeLabel,
  previewLabel,
  dir,
  onClose
}: {
  media: { url: string; type: "Image" | "Video" };
  closeLabel: string;
  previewLabel: string;
  dir: "ltr" | "rtl";
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useStudioDialog(true, dialogRef, { onClose });

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={dialogRef}
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-label={previewLabel}
      tabIndex={-1}
      data-studio-preview-lightbox
      className="fixed inset-0 z-[380] flex items-center justify-center bg-black/90 px-3 pb-[calc(20px+env(safe-area-inset-bottom))] pt-[calc(68px+env(safe-area-inset-top))] backdrop-blur-sm outline-none sm:p-6"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        aria-label={closeLabel}
        className="fixed end-[max(14px,env(safe-area-inset-right))] top-[max(14px,env(safe-area-inset-top))] z-20 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/30 bg-black/75 px-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:bg-black/95 active:scale-95"
      >
        <StudioIcon name="x" className="h-4 w-4 shrink-0" />
        <span>{closeLabel}</span>
      </button>

      {media.type === "Video" ? (
        <video
          src={media.url}
          controls
          autoPlay
          playsInline
          onClick={(event) => event.stopPropagation()}
          className="max-h-[calc(100dvh-104px-env(safe-area-inset-top)-env(safe-area-inset-bottom))] max-w-full rounded-xl bg-black object-contain shadow-2xl sm:max-h-[85dvh] sm:max-w-5xl"
        />
      ) : (
        <img
          src={media.url}
          alt={previewLabel}
          onClick={(event) => event.stopPropagation()}
          className="max-h-[calc(100dvh-104px-env(safe-area-inset-top)-env(safe-area-inset-bottom))] max-w-full rounded-xl object-contain shadow-2xl sm:max-h-[85dvh] sm:max-w-5xl"
        />
      )}
    </div>,
    document.body
  );
}

export function StudioShell({ model }: { model: StudioController }) {
  const {
    accessToken,
    activeApp,
    activeTasks,
    authReady,
    billingGenerationContext,
    billingHref,
    billingMessage,
    billingModalOpen,
    billingModalScrollRef,
    creditBalance,
    duration,
    handleGenerateClick,
    handleUpgradeKlingDraft,
    hasPendingAutoSubmit,
    isAppsHome,
    isAppsView,
    isBillingView,
    isProjectsView,
    isReferralsView,
    isSubmitting,
    loadingBillingItem,
    mobileStudioMenuOpen,
    mode,
    openBillingModal,
    previewModal,
    referralsVisible,
    saveLoginDraft,
    selectedProjectTask,
    setBillingGenerationContext,
    setBillingModalOpen,
    setCreditBalance,
    setMobileStudioMenuOpen,
    setPreviewModal,
    setVideoSidebarCollapsed,
    showVideoWorkbenchRedesign,
    sp,
    st,
    startHomeCreation,
    startStudioCreditCheckout,
    studioI18n,
    taskHistoryNote,
    tasks,
    tasksLoaded,
    upgradingDraftTaskId,
    userId,
    videoSidebarCollapsed
  } = model;

  const isCreationView = !isAppsHome && !isAppsView && !isProjectsView && !isBillingView;
  const showMobileNavigation = isAppsHome || isAppsView || isCreationView;
  const routeKey = sp.toString();
  const expandedSidebarColumns = isCreationView ? "xl:grid-cols-[240px_minmax(0,1fr)]" : "xl:grid-cols-[216px_minmax(0,1fr)]";
  const gridColumns = `md:grid-cols-[76px_minmax(0,1fr)] ${videoSidebarCollapsed ? "" : expandedSidebarColumns}`;

  const handleOpenBalanceBilling = useCallback(() => openBillingModal("balance"), [openBillingModal]);
  const handleCloseBillingModal = useCallback(() => {
    setBillingModalOpen(false);
    setBillingGenerationContext(null);
  }, [setBillingGenerationContext, setBillingModalOpen]);
  const handleContinueAfterPayment = useCallback(() => {
    setBillingModalOpen(false);
    setBillingGenerationContext(null);
    window.setTimeout(() => handleGenerateClick(), 180);
  }, [handleGenerateClick, setBillingGenerationContext, setBillingModalOpen]);
  const handlePreviewImage = useCallback((url: string) => setPreviewModal({ url, type: "Image" }), [setPreviewModal]);
  const headerSignInLink = useMemo(
    () => (
      <AuthLink href={STUDIO_SIGN_IN_URL} authOptions={{ onBeforeRedirect: () => saveLoginDraft(false) }} className="df-button df-button--secondary df-sign-in">
        <span>{st("studio.auth.signIn")}</span>
      </AuthLink>
    ),
    [saveLoginDraft, st]
  );

  return (
    <main
      dir={isRtlLocale(studioI18n.locale) ? "rtl" : "ltr"}
      data-mobile-studio-navigation={showMobileNavigation || undefined}
      className={`creative-studio relative min-h-screen w-full max-w-full overflow-x-clip${showVideoWorkbenchRedesign ? " df-video-studio" : ""}`}
    >
      <div className="w-full">
        {billingModalOpen ? <StudioBillingModal
          accessToken={accessToken}
          locale={studioI18n.locale}
          open={billingModalOpen}
          t={st}
          loadingItem={loadingBillingItem}
          message={billingMessage}
          creditBalance={creditBalance}
          generationContext={billingGenerationContext}
          scrollRef={billingModalScrollRef}
          onClose={handleCloseBillingModal}
          onCreditCheckout={startStudioCreditCheckout}
          onPaymentContinue={handleContinueAfterPayment}
        /> : null}

        <section className="relative min-h-screen w-full max-w-full bg-transparent">
          <div className={`grid min-h-screen min-w-0 transition-[grid-template-columns] duration-300 ease-out ${gridColumns}`}>
            <StudioSidebar
              referralsVisible={referralsVisible}
              referralLocale={studioI18n.locale}
              isAppsView={isAppsView}
              isBillingView={isBillingView}
              billingHref={billingHref}
              isReferralsView={isReferralsView && referralsVisible}
              t={st}
              collapsed={videoSidebarCollapsed}
              creditBalance={creditBalance}
              activeTaskCount={activeTasks.length}
              signedIn={Boolean(accessToken)}
              onOpenCredits={handleOpenBalanceBilling}
              onCollapsedChange={setVideoSidebarCollapsed}
              mode={mode}
              isAppsHome={isAppsHome}
              isProjectsView={isProjectsView}
            />

            <div className={`studio-content relative min-w-0 max-w-full ${isCreationView ? "df-workbench-content" : ""} px-3.5 pb-[calc(90px+env(safe-area-inset-bottom))] lg:px-7 lg:pb-8`}>
              <StudioHeader
                referralsVisible={referralsVisible}
                isAppsView={isAppsView}
                activeApp={activeApp}
                isBillingView={isBillingView}
                billingHref={billingHref}
                isReferralsView={isReferralsView && referralsVisible}
                t={st}
                mode={mode}
                isAppsHome={isAppsHome}
                isProjectsView={isProjectsView}
                mobileMenuOpen={mobileStudioMenuOpen}
                signedIn={Boolean(accessToken)}
                signInUrl={STUDIO_SIGN_IN_URL}
                signInLink={headerSignInLink}
                locale={studioI18n.locale}
                locales={studioI18n.locales}
                localeLabels={studioI18n.localeLabels}
                creditBalance={creditBalance}
                activeTaskCount={activeTasks.length}
                onMobileMenuOpenChange={setMobileStudioMenuOpen}
                onLocaleChange={studioI18n.setLocale}
                onBillingOpen={openBillingModal}
              />

              <StudioGuestBanner
                locale={studioI18n.locale}
                authReady={authReady}
                signedIn={Boolean(accessToken)}
                hidden={isBillingView || isProjectsView || isReferralsView}
              />

              {isBillingView ? <StudioBillingWorkspace locale={studioI18n.locale} onBalanceChange={setCreditBalance} /> : null}

              {isAppsHome ? (
                <StudioHome t={st} locale={studioI18n.locale} onCreate={startHomeCreation} />
              ) : null}

              {isReferralsView && referralsVisible ? <StudioReferrals accessToken={accessToken} locale={studioI18n.locale} /> : null}
              {isReferralsView && !referralsVisible ? <StudioHome t={st} locale={studioI18n.locale} onCreate={startHomeCreation} /> : null}
              {isProjectsView && !isReferralsView ? (
                <StudioProjects
                  locale={studioI18n.locale}
                  t={st}
                  tasks={tasks}
                  selectedTask={selectedProjectTask}
                  historyNote={taskHistoryNote}
                  duration={duration}
                  providerLabel={providerLabel}
                  onPreviewImage={handlePreviewImage}
                  upgradingDraftTaskId={upgradingDraftTaskId}
                  onUpgradeDraft={handleUpgradeKlingDraft}
                />
              ) : null}

              {isAppsView ? (
                <StudioAppsWorkspace model={model} />
              ) : !isAppsHome && !isProjectsView && !isBillingView ? (
                <div className="df-workbench-canvas">
                  <StudioCreationWorkspace model={model} />
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {previewModal ? (
          <StudioPreviewLightbox
            media={previewModal}
            closeLabel={st("studio.modal.close")}
            previewLabel={st("studio.projects.preview")}
            dir={isRtlLocale(studioI18n.locale) ? "rtl" : "ltr"}
            onClose={() => setPreviewModal(null)}
          />
        ) : null}
      </div>
      {showMobileNavigation ? <StudioBottomNavigation t={st} locale={studioI18n.locale} mode={mode} isAppsHome={isAppsHome} isAppsView={isAppsView} isProjectsView={isProjectsView} currentHref={routeKey ? `/studio?${routeKey}` : "/studio"} /> : null}
      <StudioScrollToBottom translate={st} routeKey={routeKey} />
      <StudioTaskToast
        tasks={tasks}
        activeCount={activeTasks.length}
        hidden={isProjectsView || isBillingView || isReferralsView || billingModalOpen || Boolean(previewModal) || mobileStudioMenuOpen}
        t={st}
        providerLabel={providerLabel}
      />
      <StudioWelcomeModal
        locale={studioI18n.locale}
        authReady={authReady}
        signedIn={Boolean(accessToken)}
        userId={userId}
        creditBalance={creditBalance}
        tasksLoaded={tasksLoaded}
        taskCount={tasks.length}
        suppressed={
          isProjectsView ||
          isBillingView ||
          isReferralsView ||
          Boolean(activeApp) ||
          billingModalOpen ||
          Boolean(previewModal) ||
          mobileStudioMenuOpen ||
          isSubmitting ||
          hasPendingAutoSubmit ||
          activeTasks.length > 0
        }
      />
      {!isProjectsView && !isBillingView && !isReferralsView && !billingModalOpen && !previewModal && !mobileStudioMenuOpen ? <StudioAssistant model={model} /> : null}
    </main>
  );
}
