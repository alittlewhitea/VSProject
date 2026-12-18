import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../../components/site-footer";
import { TopNav } from "../../../components/top-nav";
import { getLegalDocument, LEGAL_DOCUMENTS } from "../../../lib/legal";

export function generateStaticParams() {
  return LEGAL_DOCUMENTS.map((document) => ({ slug: document.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const document = getLegalDocument((await params).slug);
  return {
    title: document ? `${document.title} | DreamFace` : "Legal | DreamFace",
    description: document?.summary || "DreamFace legal information."
  };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const document = getLegalDocument((await params).slug);
  if (!document) notFound();

  return (
    <main className="bg-grid min-h-screen pb-14 text-[var(--ob-fg)]">
      <div className="mx-auto max-w-5xl px-4 pt-4 md:px-8 md:pt-5">
        <TopNav compact />

        <section className="card rounded-[2rem] p-6 md:p-10">
          <div className="flex flex-col gap-5 border-b border-[var(--ob-line)] pb-7 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ob-accent-gold)]">License & Terms</p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-[var(--ob-fg)] sm:text-4xl md:text-6xl">{document.title}</h1>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--ob-mute)] md:text-base">{document.summary}</p>
            </div>
            <p className="ob-chip shrink-0 px-4 py-2 text-xs font-semibold text-[var(--ob-mute)]">
              Updated {document.updatedAt}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-[220px_1fr]">
            <aside className="h-max rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--ob-accent-gold)]">Documents</p>
              <div className="mt-3 grid gap-2">
                {LEGAL_DOCUMENTS.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/legal/${item.slug}`}
                    className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                      item.slug === document.slug
                        ? "bg-[#e9c46a] text-[#0f1c22]"
                        : "text-[var(--ob-mute)] hover:bg-[var(--ob-card)] hover:text-[var(--ob-fg)]"
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </aside>

            <div className="space-y-5">
              {document.sections.map((section) => (
                <section key={section.heading} className="rounded-2xl border border-[var(--ob-line)] bg-[var(--ob-surface)] p-5">
                  <h2 className="text-xl font-bold tracking-tight text-[var(--ob-fg)] sm:text-2xl">{section.heading}</h2>
                  <div className="mt-3 space-y-3">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-7 text-[var(--ob-mute)]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}
