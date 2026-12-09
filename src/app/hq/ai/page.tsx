import type { Metadata } from "next";
import { ReservedRoute } from "@/components/layout/reserved-route";
import { assertDevelopment } from "@/lib/dev-only";

export const metadata: Metadata = {
  title: "Reserved: AYAVA AI CORE",
  robots: { index: false, follow: false },
};

/** Reserved for the AYAVA AI CORE (Phase 10). Development notice only; 404 in production. */
export default function Page() {
  assertDevelopment();
  return <ReservedRoute route="/hq/ai" module="AYAVA AI CORE" phase="Phase 10" />;
}
