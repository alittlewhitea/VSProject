"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";

/** Keep large below-fold template modules unloaded until their section is near view. */
export function StudioDeferredSection({children,id,minHeight=280,rootMargin="300px"}:{children:ReactNode;id?:string;minHeight?:number;rootMargin?:string}) {
  const ref=useRef<HTMLDivElement|null>(null),[visible,setVisible]=useState(false);
  useEffect(()=>{
    if(!ref.current)return;
    if(typeof IntersectionObserver==="undefined"){setVisible(true);return;}
    const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){setVisible(true);observer.disconnect();}},{rootMargin});
    observer.observe(ref.current);return()=>observer.disconnect();
  },[rootMargin]);
  return <div id={id} ref={ref} tabIndex={id ? -1 : undefined} className={id ? "scroll-mt-24" : undefined}
    style={{minHeight}} aria-busy={!visible}>{visible?children:null}</div>;
}
