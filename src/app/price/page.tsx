import { Suspense } from "react";
import { SiteFooter } from "../../components/site-footer";
import { PricingContent } from "../../features/billing/billing-content";
import { CREDIT_PACKS } from "../../lib/billing";
import { absoluteUrl, siteUrl } from "../../lib/site-url";

export const dynamic = "force-dynamic";

export default function PricePage() {
  const baseUrl = siteUrl();
  const priceUrl = absoluteUrl(baseUrl, "/en/price");
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${baseUrl}/#software`,
        name: "DreamFace AI Creative Studio",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web",
        url: `${baseUrl}/studio`,
        description:
          "Pay-as-you-go AI creative studio for video generation, image creation, talking avatars, and AI voice. One-time credit packs with no subscription, non-expiring purchased credits, and automatic refunds on failed generations.",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: (CREDIT_PACKS[0].amountCents / 100).toFixed(2),
          highPrice: (CREDIT_PACKS[CREDIT_PACKS.length - 1].amountCents / 100).toFixed(2),
          offerCount: CREDIT_PACKS.length,
          offers: CREDIT_PACKS.map((pack) => ({
            "@type": "Offer",
            name: `${pack.name} (${pack.credits.toLocaleString("en-US")} Credits)`,
            description: `${pack.credits.toLocaleString("en-US")} one-time non-expiring credits for AI video, image, avatar, and audio generation. No subscription or auto-renewal.`,
            price: (pack.amountCents / 100).toFixed(2),
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: priceUrl
          }))
        }
      },
      {
        "@type": "OfferCatalog",
        "@id": `${priceUrl}#catalog`,
        name: "DreamFace Pay-As-You-Go Credit Packs",
        url: priceUrl,
        itemListElement: CREDIT_PACKS.map((pack, index) => ({
          "@type": "Offer",
          position: index + 1,
          name: pack.name,
          description: `${pack.credits.toLocaleString("en-US")} credits — ${pack.idealFor}`,
          price: (pack.amountCents / 100).toFixed(2),
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: priceUrl
        }))
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingStructuredData).replace(/</g, "\\u003c") }}
      />
      <Suspense fallback={null}>
        <PricingContent surface="price" footer={<SiteFooter />} />
      </Suspense>
    </>
  );
}
