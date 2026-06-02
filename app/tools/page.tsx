/**
 * /tools — AI Tools Directory.
 *
 * Static port of stitch-screens/tools-directory-comparison-hub_a3234b35.html
 * (<main> body), wrapped in the shared SiteShell.
 *
 * Fidelity notes: external CDN image src preserved (data-alt -> alt); search,
 * filter chips, sort <select>, "Compare"/"Load More" and newsletter are
 * presentational only (no real filter/search logic); inline
 * `font-variation-settings` styles converted to React style objects.
 */

import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "The AI Tools Directory | FlowStack AI",
  description:
    "Discover, compare, and integrate the most powerful AI tools into your technical stack — high-density benchmarks and expert reviews for modern automation.",
  alternates: { canonical: "/tools" },
};

const FILTERS = [
  "All Categories",
  "AI Coding",
  "AI Chatbots",
  "AI Automation",
  "AI Design",
  "AI Productivity",
  "MCP Servers",
  "Developer Tools",
];

const FEATURED = [
  {
    badgeLetter: "C",
    badgeBg: "bg-primary-container",
    badgeText: "text-on-primary-container",
    name: "Cursor",
    sub: "The AI Code Editor",
    plan: "Freemium",
    planClass: "bg-secondary-fixed text-on-secondary-fixed",
    body: "The next-generation code editor built for programming with AI from the ground up. Native support for Claude 3.5 Sonnet and GPT-4o.",
    tags: ["Best for Large Teams", "Best for React/Next.js"],
    alt: "Dark cinematic AI coding interface with electric blue accents.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoGGJLlbHoij_xgA_78VPMzcQV45OjhuPg9xOYE5-lSgQnE7n1mnnOPKYdAWnkEHLznY0P_KJsBAC_zHuwPpkKp-excLwMRak7zFUEkNTFua6hd34bx1VLTxFyGZrBuYQ2Vwm_9xfRGTqiA4v-tQ_tHm6fDjW3H1K3DN76JhrIdmsl1lP_GoyassJSDvpwvDoLe_PdD3SZJJv57uul4YmQCMSgf86G_wMgrckJcBK8f31IhVNf-GsQm0FQcgclLTwKDwlm4hGRVxw",
  },
  {
    badgeLetter: "W",
    badgeBg: "bg-tertiary-container",
    badgeText: "text-on-tertiary-container",
    name: "Windsurf",
    sub: "Agentic IDE",
    plan: "Free",
    planClass: "bg-surface-container-highest text-on-surface",
    body: "A high-performance IDE that treats AI as an autonomous agent. Deep context awareness through advanced indexing.",
    tags: ["Best for Python", "Best for Rust"],
    alt: "Futuristic data center with glowing racks and purple highlights.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlkxMPBYV9xYUdCve02fj-FDKtSPFnN5zdO6OpQYdu_A0krXRpE1o7wsMWgjOFnqc3_j5MLW0F-4g-SIs_sb0P7iglvgPop5cOcD6lbtwELLMoyZstiGg2ju4d_51o5quAFN3a50jM-dOYJozIRkb05QOe1haw_to2YJFhyTThj6SqD4r7KawmoiQQH7evwnCY6fGIoyKreFJ1V6agRE1C-lFWFlrU1hou14ylFZrUC67ceQTOAYbIoe3yWTeRJ13FIH0ZTL5MCMk",
  },
];

const ALL_TOOLS = [
  { letter: "A", name: "Anthropic Claude", rating: "4.9", body: "Advanced AI model known for precision, safety, and 200k context window.", plan: "Freemium" },
  { letter: "P", name: "Perplexity", rating: "4.7", body: "AI-powered search engine providing direct answers with cited sources.", plan: "Freemium" },
  { letter: "N", name: "n8n", rating: "4.8", body: "Fair-code workflow automation tool. Self-hostable and node-based.", plan: "Paid" },
  { letter: "M", name: "Midjourney", rating: "4.6", body: "The industry standard for high-fidelity generative AI art and photography.", plan: "Paid" },
];

const TRENDING = [
  { n: "01", title: "Claude 3.5 Sonnet", sub: "LLM Benchmarks" },
  { n: "02", title: "Linear + AI", sub: "Issue Tracking" },
  { n: "03", title: "v0.dev", sub: "UI Generation" },
];

const MCP_SERVERS = [
  { name: "GitHub MCP", stars: "9.4k stars", desc: "Context for PRs, Issues, and Repos." },
  { name: "Slack MCP", stars: "5.1k stars", desc: "Bridge chat history into AI agents." },
  { name: "PostgreSQL MCP", stars: "4.2k stars", desc: "Natural language DB querying." },
];

const GUIDES = [
  {
    badge: "GUIDE",
    title: "Setting up a Multi-Agent MCP Stack in VS Code",
    alt: "Macro of a circuit board lit by blue light in a dark lab.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLjPpkUo-DHSc5B0YTFVfJ3zgdLCKhK6a8sLii4URDBAp0KOMkJVmxxmS4eKjsYqlwzexQw3dqOcq0zoba35b4p83wLPodp35fmyXd2j6mq21QujOL52WiDOOO57NBuvMsyGvja8YbD-EC-V659Yb0pa3aDxOZ5_T0TZRZgj1NOYZYxE1u_0z-6F9jHUJHjt1YXf5WUW0wQeTL7dnjnv8KkunWGFHEHHT8KXLXtMegbEPnaax-fJP7kXFLK_cSMs4hP4A2U62Jmyk",
  },
  {
    badge: "TUTORIAL",
    title: "How to build a custom AI agent for technical documentation",
    alt: "Cascading streams of light blue numbers over a midnight background.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCODUSwr6ewqcfcXqdw3YA59jGSsCJtH2ijL2lpWGtzS96BCobD-t0vctf9e30rLMDgd96vIG5XYzhl9xDbF2cVcgGe69QnZSP6l_Xw-Rch-tJeRiu3Dmy30swC5kgNm6Ml2Cps8zstwp1mbGy3zVOvnKHo2zI3BDNJtqTXMzwg4AVsSJeXLUqozmCJX5Bv7ExO4TVdRcfyfO9L1utOQklmsedXJZlQxUIOoCKwSTiPiOa2-ptq4duZKb2dLhcgdtDp-eOXU0pI8x8",
  },
];

const STAR_FILL = { fontVariationSettings: "'FILL' 1" } as const;

export default function ToolsPage() {
  return (
    <SiteShell>
      <main>
        {/* Hero */}
        <section className="relative bg-primary-container text-on-primary py-24 px-margin-mobile md:px-margin-desktop overflow-hidden">
          <div className="relative z-10 max-w-container-max mx-auto text-center">
            <span className="inline-block bg-secondary text-on-secondary text-label-sm px-3 py-1 rounded-full mb-6 font-geist tracking-widest uppercase">
              The Authority in AI Workflows
            </span>
            <h1 className="font-headline-xl text-headline-xl mb-6 tracking-tighter">The AI Tools Directory</h1>
            <p className="text-body-lg text-on-primary-container max-w-2xl mx-auto mb-10">
              Discover, compare, and integrate the world&apos;s most powerful AI tools into your
              technical stack. High-density benchmarks and expert reviews for modern automation.
            </p>
            <div className="max-w-xl mx-auto flex items-center bg-surface-container-lowest p-1 rounded border-2 border-secondary shadow-xl">
              <input
                className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 text-on-surface font-body-md"
                placeholder="Search by tool name, capability, or MCP protocol..."
                type="text"
              />
              <button className="bg-secondary text-on-secondary px-8 py-3 rounded font-geist font-bold hover:bg-opacity-90 transition-all">
                Search
              </button>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-16 z-40 bg-surface-container-lowest border-b border-outline-variant py-4">
          <div className="max-w-container-max mx-auto px-margin-desktop flex items-center gap-4 overflow-x-auto hide-scrollbar">
            <span className="material-symbols-outlined text-secondary">tune</span>
            {FILTERS.map((f, i) => (
              <button
                key={f}
                className={
                  i === 0
                    ? "whitespace-nowrap px-4 py-1.5 rounded-full bg-secondary text-on-secondary font-label-sm"
                    : "whitespace-nowrap px-4 py-1.5 rounded-full bg-surface-container text-on-surface hover:bg-secondary-fixed transition-all font-label-sm"
                }
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 grid grid-cols-12 gap-gutter">
          {/* Left Content */}
          <div className="col-span-12 lg:col-span-8 space-y-16">
            {/* Featured Tools */}
            <section>
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">Featured Tools</h2>
                  <p className="text-on-surface-variant font-body-md">Editor&apos;s choice for high-performance workflows.</p>
                </div>
                <Link className="text-secondary font-label-sm hover:underline flex items-center gap-1" href="/article">
                  View Editorial Calendar <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {FEATURED.map((t) => (
                  <div
                    key={t.name}
                    className="group relative bg-surface-container-lowest border border-outline-variant overflow-hidden rounded-lg hover:border-secondary transition-all shadow-sm"
                  >
                    <div className="aspect-video overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        alt={t.alt}
                        src={t.src}
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 ${t.badgeBg} rounded flex items-center justify-center ${t.badgeText} font-bold`}>
                            {t.badgeLetter}
                          </div>
                          <div>
                            <h3 className="font-headline-md text-headline-md leading-tight">{t.name}</h3>
                            <span className="text-label-sm text-on-surface-variant">{t.sub}</span>
                          </div>
                        </div>
                        <span className={`${t.planClass} font-label-sm px-2 py-0.5 rounded`}>{t.plan}</span>
                      </div>
                      <p className="text-on-surface-variant font-body-md mb-4 line-clamp-2">{t.body}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {t.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant bg-surface-container px-2 py-1"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="/comparison"
                        className="block text-center w-full py-3 bg-primary text-on-primary font-geist font-bold hover:bg-secondary transition-all"
                      >
                        Deep Dive Review
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Comparison Engine */}
            <section className="bg-surface-container rounded-xl p-8 border border-outline-variant">
              <div className="mb-8">
                <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">Comparison Engine</h2>
                <p className="text-on-surface-variant font-body-md">Head-to-head technical benchmarks for AI Code Editors.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-outline">
                      <th className="py-4 px-2 font-geist font-bold text-on-surface">Capability</th>
                      <th className="py-4 px-2 font-geist font-bold text-primary">Cursor</th>
                      <th className="py-4 px-2 font-geist font-bold text-primary">Windsurf</th>
                      <th className="py-4 px-2 font-geist font-bold text-primary">VS Code + Copilot</th>
                    </tr>
                  </thead>
                  <tbody className="text-body-md text-on-surface-variant">
                    {[
                      ["Agentic Flow", 'Native "Composer"', "Agentic Core", "Plugin Dependent"],
                      ["MCP Support", "Partial (Beta)", "Full Support", "Experimental"],
                      ["Model Choice", "Multi-model", "Proprietary Index", "Azure Open AI"],
                      ["Pricing", "$20/mo", "Tiered / Free", "$10/mo"],
                    ].map((row, idx) => (
                      <tr key={row[0]} className={idx < 3 ? "border-b border-outline-variant" : ""}>
                        <td className="py-4 px-2 font-bold">{row[0]}</td>
                        <td className="py-4 px-2">{row[1]}</td>
                        <td className={row[0] === "MCP Support" ? "py-4 px-2 text-secondary font-bold" : "py-4 px-2"}>
                          {row[2]}
                        </td>
                        <td className="py-4 px-2">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-8 text-center">
                <Link
                  href="/comparison"
                  className="inline-block px-8 py-3 bg-secondary text-on-secondary rounded font-geist font-bold shadow-lg shadow-secondary/20"
                >
                  Compare More Tools
                </Link>
              </div>
            </section>

            {/* All Tools Grid */}
            <section>
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">All Tools</h2>
                <div className="flex gap-4">
                  <select className="bg-surface-container-low border border-outline-variant text-label-sm rounded p-2 focus:ring-secondary">
                    <option>Sort by: Popularity</option>
                    <option>Sort by: Newest</option>
                    <option>Sort by: Rating</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ALL_TOOLS.map((t) => (
                  <div
                    key={t.name}
                    className="bg-surface-container-lowest border border-outline-variant p-5 rounded-lg flex flex-col hover:shadow-md transition-all group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-surface-container rounded-lg border border-outline-variant flex items-center justify-center font-bold text-primary">
                        {t.letter}
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-yellow-500 text-[18px]" style={STAR_FILL}>
                          star
                        </span>
                        <span className="text-label-sm font-bold">{t.rating}</span>
                      </div>
                    </div>
                    <h3 className="font-headline-md text-primary mb-1">{t.name}</h3>
                    <p className="text-on-surface-variant font-body-md mb-4 flex-grow">{t.body}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] font-bold text-on-surface-variant bg-surface-container-highest px-2 py-0.5 rounded">
                          {t.plan}
                        </span>
                      </div>
                      <Link
                        href="/comparison"
                        className="text-secondary font-label-sm hover:underline flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                      >
                        Compare <span className="material-symbols-outlined text-[14px]">add</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-10 py-4 border-2 border-dashed border-outline-variant text-on-surface-variant font-bold hover:bg-surface-container transition-all rounded-lg">
                Load More Tools
              </button>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="col-span-12 lg:col-span-4 space-y-12">
            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6">
              <h3 className="font-headline-md text-primary mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">trending_up</span>
                Trending Now
              </h3>
              <ul className="space-y-6">
                {TRENDING.map((t) => (
                  <li key={t.n} className="flex items-center gap-4 group cursor-pointer">
                    <span className="font-geist text-headline-md text-outline-variant group-hover:text-secondary transition-colors">
                      {t.n}
                    </span>
                    <div>
                      <h4 className="font-bold text-on-surface group-hover:text-secondary">{t.title}</h4>
                      <span className="text-label-sm text-on-surface-variant">{t.sub}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-headline-md text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">dns</span>
                  Top MCP Servers
                </h3>
                <span
                  className="material-symbols-outlined text-on-surface-variant cursor-help"
                  title="Model Context Protocol servers enable AI tools to connect with external data."
                >
                  info
                </span>
              </div>
              <div className="space-y-4">
                {MCP_SERVERS.map((s) => (
                  <div
                    key={s.name}
                    className="p-3 bg-surface-container-lowest border border-outline-variant rounded hover:border-secondary transition-colors"
                  >
                    <div className="flex justify-between mb-1">
                      <span className="font-bold text-on-surface">{s.name}</span>
                      <span className="text-label-sm text-secondary">{s.stars}</span>
                    </div>
                    <p className="text-[12px] text-on-surface-variant">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-headline-md text-primary">Integration Guides</h3>
              {GUIDES.map((g) => (
                <Link key={g.title} href="/article" className="block group cursor-pointer">
                  <div className="relative h-40 rounded-lg overflow-hidden mb-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      alt={g.alt}
                      src={g.src}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <span className="absolute bottom-3 left-3 bg-secondary text-on-secondary text-[10px] font-bold px-2 py-1 rounded">
                      {g.badge}
                    </span>
                  </div>
                  <h4 className="font-bold text-on-surface group-hover:text-secondary transition-colors line-clamp-2">
                    {g.title}
                  </h4>
                </Link>
              ))}
            </div>
          </aside>
        </div>

        {/* Newsletter CTA */}
        <section className="bg-primary text-on-primary py-20 px-margin-mobile">
          <div className="max-w-container-max mx-auto text-center">
            <h2 className="font-headline-xl text-headline-xl mb-4 tracking-tighter">Get the Stack</h2>
            <p className="text-body-lg text-on-primary-container max-w-xl mx-auto mb-10 opacity-80">
              Weekly technical deep-dives into new AI tools, benchmarking reports, and automation
              workflows. No fluff, just performance.
            </p>
            <div className="max-w-md mx-auto flex gap-2">
              <input
                className="flex-grow bg-white/10 border border-white/20 rounded px-4 py-3 focus:ring-secondary focus:border-secondary text-white"
                placeholder="Enter your work email"
                type="email"
              />
              <button className="bg-secondary text-on-secondary px-8 py-3 rounded font-geist font-bold hover:bg-opacity-90 transition-all">
                Join 45k+ Pros
              </button>
            </div>
            <p className="mt-4 text-label-sm opacity-50">Join the world&apos;s leading AI automation community.</p>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
