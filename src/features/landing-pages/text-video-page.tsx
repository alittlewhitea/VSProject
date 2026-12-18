import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopNav } from "../../components/top-nav";
import { SiteFooter } from "../../components/site-footer";
import { absoluteUrl, siteUrl } from "../../lib/site-url";
import { LocalizedStudioLink } from "./localized-studio-link";
import { textVideoCopy, type TextVideoLocale } from "./text-video-data";
import { textVideoMedia, type TextVideoMedia } from "./text-video-media";
import { VideoEvidence } from "./video-evidence";

const path = "/video/text-to-video";
const studioHref = "/studio?mode=video&workflow=text-to-video";
const languages = ["en", "es", "pt-BR"] as const;
const caseIds = ["product", "cinema", "illustration", "nature"] as const;
const promptIdeas = {
  en: ["A ceramic perfume bottle on a stone pedestal. The camera slowly circles the bottle as warm light moves across the background. Minimal studio product shot.", "A lone traveler walks through a quiet city street at dusk. The camera follows slowly from behind. Gentle rain reflects the amber streetlights.", "An illustrated fox walks through a paper-cut forest. Leaves sway gently as the camera pans right. Warm colors and a storybook style.", "Morning mist drifts across a mountain lake. A slow camera push reveals the trees reflected in the water. Soft golden light."],
  es: ["Un frasco de perfume de cerámica sobre un pedestal de piedra. La cámara gira lentamente mientras una luz cálida recorre el fondo. Estilo de fotografía de producto minimalista.", "Una persona camina por una calle tranquila al anochecer. La cámara la sigue lentamente desde atrás. La lluvia refleja las luces de la calle.", "Un zorro ilustrado camina por un bosque de papel recortado. Las hojas se mueven suavemente y la cámara gira a la derecha. Colores cálidos y estilo de cuento.", "La niebla matinal se desplaza sobre un lago de montaña. La cámara avanza lentamente y revela el reflejo de los árboles. Luz dorada suave."],
  "pt-BR": ["Um frasco de perfume de cerâmica sobre um pedestal de pedra. A câmera circula lentamente enquanto uma luz quente atravessa o fundo. Estilo de fotografia de produto minimalista.", "Uma pessoa caminha por uma rua tranquila ao anoitecer. A câmera acompanha lentamente por trás. A chuva reflete as luzes da rua.", "Uma raposa ilustrada caminha por uma floresta de papel recortado. As folhas se movem suavemente e a câmera gira à direita. Cores quentes e estilo de livro infantil.", "A névoa da manhã passa sobre um lago de montanha. A câmera avança lentamente e revela o reflexo das árvores. Luz dourada suave."]
};

function urlFor(locale: TextVideoLocale) { return locale === "en" ? path : `/${locale}${path}`; }
function isSupported(locale: string): locale is TextVideoLocale { return languages.some((value) => value === locale); }
export function textVideoMetadata(locale: string): Metadata {
  if (!isSupported(locale)) return {};
  const c = textVideoCopy[locale];
  return {
    title: { absolute: c.title }, description: c.description, robots: { index: true, follow: true },
    alternates: { canonical: absoluteUrl(siteUrl(), urlFor(locale)), languages: { ...Object.fromEntries(languages.map((lang) => [lang, absoluteUrl(siteUrl(), urlFor(lang))])), "x-default": absoluteUrl(siteUrl(), path) } },
    openGraph: { type: "website", title: c.title, description: c.description, url: absoluteUrl(siteUrl(), urlFor(locale)), locale: locale === "pt-BR" ? "pt_BR" : locale === "es" ? "es_ES" : "en_US", siteName: "DreamFace" },
    twitter: { card: "summary", title: c.title, description: c.description }
  };
}

function Media({ media, title, note, variant = 0 }: { media: TextVideoMedia | null; title: string; note: string; variant?: number }) {
  if (media) return <video aria-label={title} src={media.videoUrl} poster={media.posterUrl} controls playsInline preload="none" className="aspect-video w-full bg-[#0f1c22] object-contain" />;
  const tones = ["from-[#264653] via-[#195e56] to-[#2a9d8f]", "from-[#264653] via-[#a43316] to-[#f4a261]", "from-[#172b32] via-[#217e73] to-[#e9c46a]", "from-[#0f1c22] via-[#264653] to-[#e76f51]"];
  return <div className={`relative isolate flex aspect-video flex-col justify-end overflow-hidden bg-gradient-to-br ${tones[variant % tones.length]} p-7 text-[#faf3e1] sm:p-9`}>
    <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-16 h-64 w-64 rounded-full border-[32px] border-white/10" />
    <div aria-hidden="true" className="pointer-events-none absolute left-10 top-12 h-28 w-28 rotate-12 rounded-3xl border border-white/20 bg-white/10" />
    <p className="relative max-w-sm text-2xl font-semibold leading-tight sm:text-3xl">{title}</p>
    <p className="relative mt-3 max-w-sm text-sm leading-6 text-[#faf3e1]/80">{note}</p>
  </div>;
}

export function TextVideoPage({ locale }: { locale: string }) {
  if (!isSupported(locale)) notFound();
  const c = textVideoCopy[locale];
  const schema = [{ "@context": "https://schema.org", "@type": "WebPage", name: c.title, description: c.description, url: absoluteUrl(siteUrl(), urlFor(locale)), inLanguage: locale }, {
    "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } }))
  }];
  const primary = "inline-flex items-center justify-center rounded-full bg-[#e9c46a] px-6 py-3.5 text-sm font-black text-[#0f1c22] shadow-[0_14px_30px_rgba(233,196,106,0.28)] transition hover:-translate-y-0.5 hover:bg-[#edd086] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e9c46a]";
  const hasExamples = caseIds.some((id) => textVideoMedia[id]);
  const examplesIntro = hasExamples ? c.intro : c.examplesIntro;
  return <main className="bg-grid min-h-screen pb-14 text-[var(--ob-fg)]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-8 md:pt-5">
      <TopNav />
      <section className="grid grid-cols-1 items-center gap-8 py-10 md:gap-10 md:py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div><p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--ob-accent-gold)]">{c.eyebrow}</p><h1 className="mt-4 text-3xl font-black leading-[1.06] tracking-tight text-[var(--ob-fg)] sm:text-5xl md:text-6xl">{c.heading}</h1><p className="mt-5 text-base leading-7 text-[var(--ob-mute)] sm:text-lg sm:leading-8">{c.intro}</p><div className="mt-7 flex flex-wrap gap-3"><LocalizedStudioLink locale={locale} href={studioHref} className={primary}>{c.create}</LocalizedStudioLink><Link href={`/${locale}/price`} className="ob-chip inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold">{c.pricing}</Link></div><p className="mt-4 text-sm text-[var(--ob-mute)]">{c.note}</p></div>
        <div className="overflow-hidden rounded-3xl border border-[var(--ob-line)] bg-[var(--ob-media-bg)] shadow-[var(--ob-shadow)]"><Media media={textVideoMedia.hero} title={c.preview} note={c.previewNote} /></div>
      </section>
      {locale === "en" ? <VideoEvidence workflow="text-to-video" /> : null}
      <section className="border-t border-[var(--ob-line)] py-12 md:py-14"><div className="max-w-3xl"><h2 className="text-2xl font-black tracking-tight text-[var(--ob-fg)] sm:text-3xl md:text-4xl">{c.examples}</h2><p className="mt-4 leading-8 text-[var(--ob-mute)]">{examplesIntro}</p></div>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">{caseIds.map((id, i) => {
          const media = textVideoMedia[id];
          return <article key={id} className="card overflow-hidden rounded-2xl"><Media media={media} title={c.scenes[i][0]} note={c.concept} variant={i} /><div className="p-6"><h3 className="text-xl font-bold text-[var(--ob-fg)]">{c.scenes[i][0]}</h3><p className="mt-2 text-sm leading-7 text-[var(--ob-mute)]">{c.scenes[i][1]}</p>{media && <p className="mt-3 text-xs font-semibold text-[var(--ob-accent-teal)]">{[media.model, media.duration, media.resolution].filter(Boolean).join(" · ")}</p>}<div className="mt-4 rounded-xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-4"><p className="text-xs font-bold uppercase tracking-wider text-[var(--ob-accent-gold)]">{c.prompt}</p><p className="mt-2 text-sm leading-7 text-[var(--ob-mute)]">{media?.prompt || promptIdeas[locale][i]}</p></div></div></article>;
        })}</div>
      </section>
      <section className="border-t border-[var(--ob-line)] py-12 md:py-14"><h2 className="text-2xl font-black text-[var(--ob-fg)] sm:text-3xl md:text-4xl">{c.how}</h2><div className="mt-7 grid gap-4 md:grid-cols-3">{c.steps.map(([name, body], i) => <article key={name} className="card rounded-2xl p-6"><p className="text-sm font-bold text-[var(--ob-accent-gold)]">0{i + 1}</p><h3 className="mt-3 text-xl font-bold text-[var(--ob-fg)]">{name}</h3><p className="mt-3 text-sm leading-7 text-[var(--ob-mute)]">{body}</p></article>)}</div></section>
      <section className="card tone-mint grid gap-8 rounded-3xl p-7 md:grid-cols-2 md:p-10"><div><h2 className="text-2xl font-black text-[var(--ob-fg)] sm:text-3xl">{c.models}</h2><p className="mt-4 text-sm leading-8 text-[var(--ob-mute)]">{c.modelCopy}</p></div><div><p className="text-sm leading-8 text-[var(--ob-mute)]">{c.credits}</p><Link href={`/${locale}/price`} className="mt-5 inline-block text-sm font-bold text-[var(--ob-accent-gold)] underline underline-offset-4">{c.pricing}</Link></div></section>
      <section className="py-12 md:py-14"><h2 className="text-3xl font-black tracking-tight text-[var(--ob-fg)] sm:text-4xl md:text-5xl">{c.faq}</h2><p className="mt-4 text-base leading-8 text-[var(--ob-mute)]">{c.faqIntro}</p><div className="mt-7 grid gap-3 lg:grid-cols-2">{c.faqs.map(([question, answer], i) => <article key={question} className={`card motion-smooth lift-soft h-full rounded-2xl p-6 ${i % 3 === 0 ? "tone-blue" : i % 3 === 1 ? "tone-peach" : "tone-mint"}`}><h3 className="text-lg font-bold tracking-tight text-[var(--ob-fg)]">{question}</h3><p className="mt-2 text-sm leading-7 text-[var(--ob-mute)]">{answer}</p></article>)}</div><LocalizedStudioLink locale={locale} href={studioHref} className={`mt-8 ${primary}`}>{c.create}</LocalizedStudioLink></section>
      <SiteFooter />
    </div>
  </main>;
}
