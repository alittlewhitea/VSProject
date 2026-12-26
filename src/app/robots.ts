import type { MetadataRoute } from "next";
import { siteUrl } from "../lib/site-url";

const PRIVATE_DISALLOW = [
  "/admin",
  "/api",
  "/billing",
  "/*/billing",
  "/creations",
  "/dashboard",
  "/dev",
  "/r/"
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [...PRIVATE_DISALLOW, "/auth"]
      },
      {
        userAgent: ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended"],
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: [...PRIVATE_DISALLOW, "/auth", "/*/auth"]
      }
    ],
    sitemap: `${baseUrl}/sitemap.xml`
  };
}
