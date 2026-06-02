/**
 * /article — desktop article page template.
 *
 * Static port of stitch-screens/desktop-article-page-master_469051e6.html,
 * wrapped in the shared SiteShell (Header + Footer). No CMS/data fetching yet.
 */

import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";
import ArticleTemplate from "@/components/article/ArticleTemplate";

export const metadata: Metadata = {
  title: "Mastering Claude 3.5 Sonnet | FlowStack AI Editorial",
  description:
    "A technical deep dive into Claude 3.5 Sonnet: prompt engineering, architectural overview, advanced coding patterns, and Cursor vs Windsurf performance.",
  alternates: { canonical: "/article" },
};

export default function ArticlePage() {
  return (
    <SiteShell>
      <ArticleTemplate />
    </SiteShell>
  );
}
