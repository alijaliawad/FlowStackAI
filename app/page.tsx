/**
 * FlowStack AI — desktop homepage.
 *
 * Composed from the section components ported from
 * stitch-screens/desktop-homepage-master_7cf7dfcb.html, wrapped in the shared
 * SiteShell (Header + Footer). Order matches the Stitch source exactly:
 *   Hero -> Featured Intelligence -> Core Tech Categories -> Newsletter (The Stack)
 */

import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import Hero from "@/components/home/Hero";
import FeaturedIntelligence from "@/components/home/FeaturedIntelligence";
import CategoriesSection from "@/components/home/CategoriesSection";
import NewsletterSection from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  title: "FlowStack AI | Technical Authority in Automation",
  description:
    "The definitive technical resource for engineers building at the intersection of LLMs, automated workflows, and complex AI orchestration.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <FeaturedIntelligence />
      <CategoriesSection />
      <NewsletterSection />
    </SiteShell>
  );
}
