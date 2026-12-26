import type { Metadata } from "next";
import { extractGalleryId, galleryItemPath, mapGalleryRow } from "../../../lib/gallery";
import { isCleanGalleryRow } from "../../../lib/gallery-health";
import { fetchPublishedGalleryItem } from "../../../lib/gallery-server";
import { absoluteUrl, siteUrl } from "../../../lib/site-url";
import { SiteFooter } from "../../../components/site-footer";
import { GalleryDetailClient } from "./gallery-detail-client";

type GalleryDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

function promptDescription(prompt: string) {
  const cleaned = prompt.replace(/\s+/g, " ").trim();
  return cleaned.length > 155 ? `${cleaned.slice(0, 152)}...` : cleaned;
}

export async function generateMetadata({ params }: GalleryDetailPageProps): Promise<Metadata> {
  const itemId = extractGalleryId((await params).id);
  const row = await fetchPublishedGalleryItem(itemId).catch(() => null);
  if (!row) {
    return {
      title: "Gallery Item | DreamFace",
      description: "Curated AI prompt reference from DreamFace.",
      robots: { index: false, follow: true }
    };
  }

  const item = mapGalleryRow(row);
  const description = promptDescription(item.prompt);
  const clean = isCleanGalleryRow(row);
  const modelTag = item.model?.trim() || "AI Image";

  return {
    title: `${item.title} — ${modelTag} Prompt`,
    description,
    ...(!clean ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: absoluteUrl(siteUrl(), galleryItemPath(item))
    },
    openGraph: {
      title: `${item.title} — ${modelTag} Prompt | DreamFace`,
      description,
      type: "article",
      url: absoluteUrl(siteUrl(), galleryItemPath(item)),
      images: [
        {
          url: item.imageUrl,
          alt: item.title,
          width: item.width || undefined,
          height: item.height || undefined
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description,
      images: [item.imageUrl]
    }
  };
}

export default async function GalleryDetailPage({ params }: GalleryDetailPageProps) {
  const itemId = extractGalleryId((await params).id);
  const row = await fetchPublishedGalleryItem(itemId).catch(() => null);
  const initialItem = row ? mapGalleryRow(row) : null;
  const baseUrl = siteUrl();
  const structuredData = initialItem
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ImageObject",
            "@id": `${absoluteUrl(baseUrl, galleryItemPath(initialItem))}#image`,
            name: initialItem.title,
            description: promptDescription(initialItem.prompt),
            caption: initialItem.prompt,
            contentUrl: initialItem.imageUrl,
            thumbnailUrl: initialItem.thumbnailUrl || initialItem.imageUrl,
            ...(initialItem.width ? { width: initialItem.width } : {}),
            ...(initialItem.height ? { height: initialItem.height } : {}),
            ...(initialItem.publishedAt ? { datePublished: initialItem.publishedAt } : {}),
            creator: initialItem.authorName || initialItem.authorHandle
              ? { "@type": "Person", name: initialItem.authorName || initialItem.authorHandle }
              : { "@type": "Organization", name: "DreamFace" }
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "DreamFace", item: `${baseUrl}/en` },
              { "@type": "ListItem", position: 2, name: "Gallery", item: absoluteUrl(baseUrl, "/gallery") },
              { "@type": "ListItem", position: 3, name: initialItem.title, item: absoluteUrl(baseUrl, galleryItemPath(initialItem)) }
            ]
          }
        ]
      }
    : null;

  return (
    <>
      {structuredData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      ) : null}
      <GalleryDetailClient itemId={itemId} initialItem={initialItem} footer={<SiteFooter />} />
    </>
  );
}
