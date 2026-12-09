import type { Metadata } from "next";
import { ReservedRoute } from "@/components/layout/reserved-route";
import { assertDevelopment } from "@/lib/dev-only";

export const metadata: Metadata = {
  title: "Reserved: client portal",
  robots: { index: false, follow: false },
};

/** Reserved for the client portal (Phase 07). Development notice only; 404 in production. */
export default function Page() {
  assertDevelopment();
  return <ReservedRoute route="/portal" module="client portal" phase="Phase 07" />;
}
