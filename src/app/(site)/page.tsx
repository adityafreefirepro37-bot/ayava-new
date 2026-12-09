import type { Metadata } from "next";
import { AiTechnology } from "@/components/site/sections/ai-technology";
import { FeaturedWork } from "@/components/site/sections/featured-work";
import { FinalCta } from "@/components/site/sections/final-cta";
import { Hero } from "@/components/site/sections/hero";
import { Industries } from "@/components/site/sections/industries";
import { Insights } from "@/components/site/sections/insights";
import { Introduction } from "@/components/site/sections/introduction";
import { Performance } from "@/components/site/sections/performance";
import { Process } from "@/components/site/sections/process";
import { Services } from "@/components/site/sections/services";
import { Testimonials } from "@/components/site/sections/testimonials";
import { TrustStrip } from "@/components/site/sections/trust-strip";
import { WhyAyava } from "@/components/site/sections/why-ayava";
import { JsonLd } from "@/components/site/json-ld";
import { brand } from "@/content/site/company";

export const metadata: Metadata = {
  title: { absolute: `${brand.name} · ${brand.tagline}` },
  description: brand.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${brand.name} · ${brand.tagline}`,
    description: brand.description,
    url: "/",
  },
};

/* Organization structured data: name, slogan and description only. No contact
 * details, address, logo claims or social profiles until they are verified (FD-07). */
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brand.name,
  slogan: brand.tagline,
  description: brand.description,
};

/**
 * Homepage. Sections 01 (announcement) and 02 (navigation) come from the site
 * layout, and 16 (mega footer) closes it; 03 to 15 are composed here in the
 * order approved in Prompt 02.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={organization} />
      <Hero />
      <TrustStrip />
      <Introduction />
      <Services />
      <FeaturedWork />
      <Industries />
      <WhyAyava />
      <Process />
      <AiTechnology />
      <Performance />
      <Testimonials />
      <Insights />
      <FinalCta />
    </>
  );
}
