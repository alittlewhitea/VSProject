import { NextResponse } from "next/server";
import { getLiveModelPricingRows } from "../../../lib/fal-pricing";

export const dynamic = "force-dynamic";

const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedResponse: { rows: Awaited<ReturnType<typeof getLiveModelPricingRows>>; checkedAt: string; expiresAt: number } | null = null;
let inflightRequest: Promise<Awaited<ReturnType<typeof getLiveModelPricingRows>>> | null = null;

export async function GET() {
  const now = Date.now();
  if (!cachedResponse || cachedResponse.expiresAt <= now) {
    if (!inflightRequest) {
      inflightRequest = getLiveModelPricingRows().finally(() => {
        inflightRequest = null;
      });
    }
    const rows = await inflightRequest;
    cachedResponse = {
      rows,
      checkedAt: new Date().toISOString(),
      expiresAt: Date.now() + CACHE_TTL_MS
    };
  }
  return NextResponse.json(
    {
      rows: cachedResponse.rows,
      checkedAt: cachedResponse.checkedAt
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600"
      }
    }
  );
}
