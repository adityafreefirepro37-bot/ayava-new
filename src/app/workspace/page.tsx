import type { Metadata } from "next";
import { ReservedRoute } from "@/components/layout/reserved-route";
import { assertDevelopment } from "@/lib/dev-only";

export const metadata: Metadata = {
  title: "Reserved: employee workspace",
  robots: { index: false, follow: false },
};

/** Reserved for the employee workspace (Phase 08). Development notice only; 404 in production. */
export default function Page() {
  assertDevelopment();
  return <ReservedRoute route="/workspace" module="employee workspace" phase="Phase 08" />;
}
