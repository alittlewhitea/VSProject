import { SiteFooter } from "../../components/site-footer";
import { TopNav } from "../../components/top-nav";
import { AppButton } from "../../components/ui/button";
import { absoluteUrl, siteUrl } from "../../lib/site-url";

const pillars = [
  {
    title: "Leading AI tools",
    body:
      "DreamFace brings together current AI models for image, video, and voiceover creation with curated prompts, production-ready workflows, and editing utilities. Everything sits in one workspace so creators can move from idea to polished asset without chasing tools across tabs.",
    cta: "Explore AI Tools",
    href: "/studio?mode=image&workflow=text-to-image"
  },
  {
    title: "Our mission",
    body:
      "Our mission is to help creators, founders, and brands bring visual ideas to life with speed and confidence. Whether you are telling a story, launching a product, testing ad concepts, or building a campaign, DreamFace gives you the AI tools and creative structure to make high-quality work without unnecessary friction.",
    cta: "Learn More",
    href: "/gallery"
  },
  {
    title: "Creator community",
    body:
      "DreamFace is built for the new generation of visual creators: solo makers, agencies, ecommerce teams, social studios, and brand marketers. We focus on legally aware AI workflows, reusable prompts, credit-based generation, and organized creation history so you can spend more time creating and less time managing the process.",
    cta: "Start Creating",
    href: "/studio?mode=image&workflow=text-to-image"
  }
];

const companyDetails = [
  { label: "Company", value: "Dreamface LTD" },
  { label: "Registered office", value: "82A James Carter Road, Mildenhall, IP28 7DE, United Kingdom" },
  { label: "Support & billing", value: "support@dreamface.io", href: "mailto:support@dreamface.io" },
  {
    label: "Content safety & abuse reports",
    value: "Report prohibited images, videos, avatars, or audio to support@dreamface.io (acknowledged within 24 hours; reviewed within 24–72 hours)",
    href: "mailto:support@dreamface.io?subject=Content%20Safety%20%2F%20Abuse%20Report"
  }
];

export const metadata = {
  title: "About Us",
  description: "Learn about DreamFace, our mission, AI tools, and creator-focused workflow.",
  alternates: { canonical: absoluteUrl(siteUrl(), "/about") },
  openGraph: {
    title: "About DreamFace",
    description: "Learn about DreamFace, our mission, AI tools, and creator-focused workflow.",
    url: absoluteUrl(siteUrl(), "/about"),
    type: "website"
  }
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function AboutPage() {
  return (
    <main className="bg-grid min-h-screen pb-14">
      <div className="mx-auto max-w-[1540px] px-4 pt-4 md:px-8 md:pt-5">
        <TopNav />

        <section
          className="rounded-[2rem] border border-[var(--ob-line)] p-6 shadow-[var(--ob-shadow)] md:p-10"
          style={{ background: "var(--ob-hero-bg)" }}
        >
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">About Us</p>
              <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-tight text-[var(--ob-fg)] sm:text-5xl md:text-7xl">
                AI creation tools for teams that move fast.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--ob-mute)] md:text-lg">
                DreamFace helps creators and brands produce standout visual content with modern AI models, reusable prompt workflows, credit-based generation, and a growing library of creative references.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <AppButton href="/studio?mode=image&workflow=text-to-image" variant="primary">Open Studio</AppButton>
                <AppButton href="/gallery" variant="secondary">Browse Gallery</AppButton>
              </div>
            </div>

            <div className="grid gap-3">
              <div className="rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-mute)]">Legal entity</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ob-fg)]">Dreamface LTD</p>
                <p className="mt-3 text-sm leading-6 text-[var(--ob-mute)]">
                  UK company details for DreamFace account, billing, product, and business enquiries.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-card)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-mute)]">Registered office</p>
                  <p className="mt-2 text-lg font-semibold leading-7 tracking-tight text-[var(--ob-fg)]">
                    82A James Carter Road, Mildenhall, IP28 7DE
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-card)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-mute)]">Support</p>
                  <a href="mailto:support@dreamface.io" className="mt-2 block break-all text-lg font-semibold tracking-tight text-[var(--ob-accent-gold)] transition hover:underline">
                    support@dreamface.io
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              className={`card rounded-3xl p-7 ${
                index === 0 ? "tone-blue" : index === 1 ? "tone-mint" : "tone-violet"
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">0{index + 1}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--ob-fg)]">{pillar.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[var(--ob-mute)]">{pillar.body}</p>
              <div className="mt-6">
                <AppButton href={pillar.href} variant={index === 1 ? "dark" : "secondary"} size="md">
                  {pillar.cta}
                </AppButton>
              </div>
            </article>
          ))}
        </section>

        <section
          className="mt-8 rounded-[2rem] border border-[var(--ob-line)] p-6 shadow-[var(--ob-shadow)] md:p-9"
          style={{ background: "var(--ob-trial-bg)" }}
        >
          <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-accent-gold)]">Why DreamFace</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ob-fg)] sm:text-4xl md:text-5xl">Built around creative momentum.</h2>
            </div>
            <div className="grid gap-3">
              {[
                "Route image and video tasks through a unified workflow.",
                "Track credits, task status, and generated work in one account.",
                "Use prompt galleries as starting points for faster iteration.",
                "Keep commercial usage, copyright, and privacy terms visible from day one."
              ].map((item) => (
                <div key={item} className="rounded-xl border border-[var(--ob-line)] bg-[var(--ob-card)] px-4 py-3 text-sm text-[var(--ob-fg)]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="card mt-8 scroll-mt-24 rounded-[2rem] p-6 md:p-9"
        >
          <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-accent-teal)]">Company & Contact</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--ob-fg)] sm:text-4xl md:text-5xl">Professional support for your creative workflow.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--ob-mute)] md:text-base">
                DreamFace is operated by Dreamface LTD. For account, billing, product, or business enquiries, contact our support team and we will route your request to the right place.
              </p>
              <div className="mt-6">
                <AppButton href="mailto:support@dreamface.io" variant="primary" size="md">
                  Email Support
                </AppButton>
              </div>
            </div>

            <div className="grid gap-3">
              {companyDetails.map((item) => (
                <div key={item.label} className="rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ob-mute)]">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="mt-2 block break-words text-lg font-semibold tracking-tight text-[var(--ob-accent-gold)] transition hover:underline">
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-lg font-semibold leading-7 tracking-tight text-[var(--ob-fg)]">{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}
