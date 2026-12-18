import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../components/site-footer";
import { TopNav } from "../../components/top-nav";
import { LocalizedStudioLink } from "./localized-studio-link";
import { absoluteUrl, siteUrl } from "../../lib/site-url";
import { getLandingData, landingPath, type LandingKind, type LandingLocale } from "./localized-data";

export function supportedLandingLocale(locale:string): locale is LandingLocale { return locale === "es" || locale === "pt-BR"; }
export function landingAlternates(kind:LandingKind) {
  const base=siteUrl(), path=landingPath(kind);
  return { en:absoluteUrl(base,path), es:absoluteUrl(base,`/es${path}`), "pt-BR":absoluteUrl(base,`/pt-BR${path}`), "x-default":absoluteUrl(base,path) };
}
export function landingMetadata(locale:string,kind:LandingKind):Metadata {
  if (!supportedLandingLocale(locale)) return {};
  const content=getLandingData(locale,kind), url=absoluteUrl(siteUrl(),`/${locale}${landingPath(kind)}`);
  return { title:{absolute:content.title}, description:content.description, robots:{index:true,follow:true}, alternates:{canonical:url,languages:landingAlternates(kind)}, openGraph:{type:"website",url,title:content.title,description:content.description,siteName:"DreamFace",locale:locale==="es"?"es_ES":"pt_BR"}, twitter:{card:"summary",title:content.title,description:content.description} };
}
export function LocalizedLanding({locale,kind}:{locale:string;kind:LandingKind}) {
  if(!supportedLandingLocale(locale)) notFound();
  const c=getLandingData(locale,kind), path=landingPath(kind);
  const studioHref=kind==="text-image"?"/studio?mode=image&workflow=text-to-image":"/studio?mode=video&workflow=image-to-video";
  const schema=[{"@context":"https://schema.org","@type":"WebPage",name:c.title,description:c.description,url:absoluteUrl(siteUrl(),`/${locale}${path}`),inLanguage:locale},{"@context":"https://schema.org","@type":"FAQPage",mainEntity:c.faqs.map(([question,answer])=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}}))}];
  const faqTitle=locale==="es"?"Preguntas frecuentes":"Perguntas frequentes";
  const help=locale==="es"?"Ayuda y consejos":"Ajuda e dicas";
  const credits=locale==="es"?"Paquetes de créditos de pago único, sin renovación automática. Los créditos de prueba dependen de los requisitos de registro.":"Pacotes de créditos de compra única, sem renovação automática. Os créditos de teste dependem da elegibilidade no cadastro.";
  return <main className="bg-grid min-h-screen pb-14 text-[var(--ob-fg)]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-8 md:pt-5">
      <TopNav />
      <section className="py-12 md:py-20">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--ob-accent-gold)]">{c.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight tracking-tight text-[var(--ob-fg)] sm:text-4xl md:text-6xl">{c.heading}</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--ob-mute)] sm:text-lg sm:leading-8">{c.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3"><LocalizedStudioLink locale={locale} href={studioHref} className="inline-flex items-center justify-center rounded-full bg-[#e9c46a] px-6 py-3.5 text-sm font-black text-[#0f1c22] shadow-[0_14px_30px_rgba(233,196,106,0.28)] transition hover:-translate-y-0.5 hover:bg-[#edd086]">{c.cta}</LocalizedStudioLink><Link href={`/${locale}/price`} className="ob-chip inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold">{c.price}</Link></div>
        <p className="mt-4 text-sm text-[var(--ob-mute)]">{c.notice}</p>
      </section>
      <section className="border-t border-[var(--ob-line)] py-12 md:py-14"><h2 className="text-2xl font-black text-[var(--ob-fg)] sm:text-3xl">{c.how}</h2><div className="mt-7 grid gap-4 md:grid-cols-3">{c.steps.map(([name,detail],i)=><div key={name} className="card rounded-2xl p-6"><p className="text-sm font-black text-[var(--ob-accent-gold)]">0{i+1}</p><h3 className="mt-3 text-xl font-bold text-[var(--ob-fg)]">{name}</h3><p className="mt-3 text-sm leading-7 text-[var(--ob-mute)]">{detail}</p></div>)}</div></section>
      <section className="grid gap-8 border-t border-[var(--ob-line)] py-12 md:grid-cols-2 md:py-14"><div><h2 className="text-2xl font-black text-[var(--ob-fg)] sm:text-3xl">{c.ideasTitle}</h2><p className="mt-4 leading-8 text-[var(--ob-mute)]">{c.ideas}</p><p className="mt-4 text-sm leading-7 text-[var(--ob-mute)]">{c.example}</p></div><div className="card tone-mint rounded-2xl p-7"><h2 className="text-2xl font-black text-[var(--ob-fg)]">{c.pricingTitle}</h2><p className="mt-4 text-sm leading-7 text-[var(--ob-mute)]">{c.pricing}</p><p className="mt-4 text-sm leading-7 text-[var(--ob-mute)]">{credits}</p><Link href={`/${locale}/price`} className="mt-4 inline-block text-sm font-bold text-[var(--ob-accent-gold)] underline underline-offset-4">{c.price}</Link></div></section>
      <section className="border-t border-[var(--ob-line)] py-12 md:py-14"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--ob-accent-gold)]">{help}</p><h2 className="mt-3 text-3xl font-black tracking-tight text-[var(--ob-fg)] sm:text-4xl md:text-5xl">{faqTitle}</h2><p className="mt-4 max-w-4xl text-base leading-8 text-[var(--ob-mute)]">{c.faqIntro}</p><div className="mt-7 grid gap-3 lg:grid-cols-2">{c.faqs.map(([question,answer],i)=><article key={question} className={`card motion-smooth lift-soft h-full rounded-2xl p-6 ${i%3===0?"tone-blue":i%3===1?"tone-peach":"tone-mint"}`}><h3 className="text-lg font-bold tracking-tight text-[var(--ob-fg)]">{question}</h3><p className="mt-2 text-sm leading-7 text-[var(--ob-mute)]">{answer}</p></article>)}</div><LocalizedStudioLink locale={locale} href={studioHref} className="mt-8 inline-flex items-center justify-center rounded-full bg-[#e9c46a] px-6 py-3.5 text-sm font-black text-[#0f1c22] shadow-[0_14px_30px_rgba(233,196,106,0.28)] transition hover:-translate-y-0.5 hover:bg-[#edd086]">{c.cta}</LocalizedStudioLink></section>
      <SiteFooter />
    </div>
  </main>;
}
