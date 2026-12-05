import { NextResponse } from "next/server";
import { getRequestCountryCode } from "../../../../../lib/credits";
import { paypalWalletConfiguration } from "../../../../../lib/paypal";
export const dynamic = "force-dynamic";
export function GET(request: Request) {
  return NextResponse.json(
    { ...paypalWalletConfiguration(), viewerCountry: getRequestCountryCode(request.headers) },
    { headers: { "Cache-Control": "no-store" } }
  );
}
