import { Suspense } from "react";
import { SiteFooter } from "../../components/site-footer";
import { PricingContent } from "../../features/billing/billing-content";

export default function PricePage() {
  return (
    <Suspense fallback={null}>
      <PricingContent surface="price" footer={<SiteFooter />} />
    </Suspense>
  );
}
