import type { Metadata } from "next";
import { ReservedRoute } from "@/components/layout/reserved-route";
import { assertDevelopment } from "@/lib/dev-only";

export const metadata: Metadata = {
  title: "Reserved: HQ admin area",
  robots: { index: false, follow: false },
};

/** Reserved for the HQ admin area (Phase 05). Development notice only; 404 in production. */
export default function Page() {
  assertDevelopment();
  return <ReservedRoute route="/hq" module="HQ admin area" phase="Phase 05" />;
}
