/**
 * /comparison — Cursor vs Windsurf comparison page.
 *
 * Static port of stitch-screens/cursor-vs-windsurf-comparison_faa640a0.html
 * (<main> body), wrapped in the shared SiteShell.
 *
 * Fidelity notes: external CDN image src preserved (data-alt -> alt); buttons,
 * inputs and the newsletter are presentational only (no comparison engine);
 * the source's keyboard / chart-hover scripts are omitted (kept static). The
 * verdict copy preserves the source's literal `**...**` markers verbatim.
 */

import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Cursor vs Windsurf: The Ultimate Agentic IDE Showdown | FlowStack AI",
  description:
    "A deep technical comparison of Cursor and Windsurf — agentic flow, context engines, MCP support, pricing, and a final verdict for AI-native coding.",
  alternates: { canonical: "/comparison" },
};

const METRICS = [
  { label: "Generation Speed", icon: "speed", windsurf: "98%", cursor: "85%" },
  { label: "Context Recall", icon: "psychology", windsurf: "92%", cursor: "94%" },
  { label: "Refactor Accuracy", icon: "build", windsurf: "89%", cursor: "88%" },
];

const BENCHMARKS = [
  ["Agentic Flow", "Composer (Multi-file edits)", "Flow (Persistent agency)"],
  ["Context Engine", "Cursor Index (.cursorrules)", "Context-Aware Pipeline (CAP)"],
  ["Model Choice", "Claude 3.5 Sonnet, GPT-4o, Custom", "Claude 3.5 Sonnet, GPT-4o, Codeium"],
  ["MCP Support", "Full Support (Via Config)", "Native Native Implementation"],
  ["Terminal Integration", "AI-Command line suggestions", "Deep shell awareness & automation"],
];

export default function ComparisonPage() {
  return (
    <SiteShell>
      <main className="max-w-container-max mx-auto px-gutter py-12 lg:grid lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <article className="lg:col-span-9">
          {/* Hero */}
          <section className="mb-20 hero-gradient p-8 rounded-xl border border-outline-variant bg-surface-container-lowest">
            <nav className="flex items-center gap-2 mb-6 text-label-sm text-on-surface-variant uppercase tracking-wider">
              <Link className="hover:text-secondary transition-colors" href="/tools">Tools</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <Link className="hover:text-secondary transition-colors" href="/comparison">IDE Comparisons</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-secondary font-bold">Cursor vs Windsurf</span>
            </nav>
            <div className="flex items-start justify-between gap-4 mb-6">
              <h1 className="font-headline-xl text-headline-xl text-on-surface leading-tight">
                Cursor vs Windsurf: <br />
                <span className="text-secondary">The Ultimate Agentic IDE Showdown</span>
              </h1>
              <div className="bg-secondary-container text-on-secondary-container px-4 py-2 rounded font-bold flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-tighter">Current Winner</span>
                <span className="text-headline-md">Windsurf</span>
              </div>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mb-8 leading-relaxed">
              The battle for the modern developer&apos;s desktop has shifted from simple autocompletion
              to fully autonomous agents. We dive deep into the two titans of AI-native coding: the
              veteran Cursor and the newcomer Windsurf by Codeium. Discover which tool actually builds
              software, rather than just suggesting snippets.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-on-primary px-8 py-4 rounded font-bold flex items-center gap-2 hover:opacity-90 transition-all">
                Try Cursor <span className="material-symbols-outlined">arrow_outward</span>
              </button>
              <button className="bg-secondary text-on-secondary px-8 py-4 rounded font-bold flex items-center gap-2 hover:opacity-90 transition-all">
                Try Windsurf <span className="material-symbols-outlined">bolt</span>
              </button>
            </div>
          </section>

          {/* Performance Metrics */}
          <section className="mb-20">
            <h2 className="font-headline-lg text-headline-lg mb-8">Performance Metrics</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {METRICS.map((m) => (
                <div key={m.label} className="bg-surface-container p-6 rounded border border-outline-variant">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-label-sm uppercase">{m.label}</span>
                    <span className="material-symbols-outlined text-secondary">{m.icon}</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-label-sm mb-1">
                        <span>Windsurf</span>
                        <span className="font-bold">{m.windsurf}</span>
                      </div>
                      <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                        <div className="h-full bg-secondary" style={{ width: m.windsurf }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-label-sm mb-1">
                        <span>Cursor</span>
                        <span className="font-bold">{m.cursor}</span>
                      </div>
                      <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: m.cursor }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Benchmarks */}
          <section className="mb-20 overflow-x-auto">
            <h2 className="font-headline-lg text-headline-lg mb-8">Technical Benchmarks</h2>
            <table className="w-full text-left border-collapse border border-outline-variant">
              <thead>
                <tr className="bg-surface-container-high">
                  <th className="p-6 font-bold text-label-sm uppercase border-r border-outline-variant">Feature</th>
                  <th className="p-6 font-bold text-label-sm uppercase border-r border-outline-variant">Cursor (Fork of VS Code)</th>
                  <th className="p-6 font-bold text-label-sm uppercase">Windsurf (Next-Gen IDE)</th>
                </tr>
              </thead>
              <tbody className="font-body-md">
                {BENCHMARKS.map((row) => (
                  <tr key={row[0]} className="border-t border-outline-variant">
                    <td className="p-6 font-bold border-r border-outline-variant">{row[0]}</td>
                    <td className="p-6 border-r border-outline-variant">{row[1]}</td>
                    <td className="p-6 bg-secondary-container/5">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Pros and Cons */}
          <section className="mb-20 grid md:grid-cols-2 gap-8">
            {/* Cursor */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-12 h-12 rounded bg-surface-container"
                  alt="Cursor logo"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0C_m-GXUAuKDw-eIglDBrwH91xsbDnwsyiLXpP4_2Ol48fdyXV0IkTfkQfE8gKCeqyBn6G4nkgROi3MaA49C5FrYpArxI3kWdUwJy-5WSmJtP45C3rZfTvqpuEorAB0Y3b6dWzNe5bqjf8yAR28XO5EXtNdZ0mcA1e1Z6efhzUQBemsPDTqOpaGljh2p_5pkZxHlwqBHDHRzicG9NnNKA5w_NDnk4QCEoabce9CPWh-ZHjyBt5j51BsfsoCqrRYaKGKi_uuunxhc"
                />
                <h3 className="font-headline-md text-headline-md">Cursor Analysis</h3>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-primary shadow-sm">
                <h4 className="font-bold text-label-sm uppercase mb-4 text-primary">Strengths</h4>
                <ul className="space-y-3 font-body-md text-on-surface-variant">
                  {[
                    "Industry-standard model optimization (Claude 3.5 is best-in-class here).",
                    '"Cursor Composer" feels more intuitive for multi-file generation.',
                    "Huge community support and extensive .cursorrules ecosystem.",
                  ].map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-green-600 text-[18px] mt-1">check_circle</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-error shadow-sm opacity-80">
                <h4 className="font-bold text-label-sm uppercase mb-4 text-error">Trade-offs</h4>
                <ul className="space-y-3 font-body-md text-on-surface-variant">
                  {[
                    "Can occasionally get stuck in loops with large file structures.",
                    "Performance can dip when indexing massive monorepos.",
                  ].map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-error text-[18px] mt-1">cancel</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Windsurf */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-12 h-12 rounded bg-surface-container"
                  alt="Windsurf logo"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxXya003E3QrV6kDO7suYZf5Vh62Z6EeOgU_nBkx_af-stw--vWzX9fqWvO0DRxNaMt9vnvO_eChHhVNDGoekuyxdDpnxe-fWeqJ0C94Pvynu2vpDyY0pEH9Hj9eQlo-9LNRc5m0wgvDAyhT7lDIxYoFZG1lDJN0QxsotfbAQx3Z6D2Vex0AANapm_YqWkRpTijH5NswLwvIWcUnVrGAOEs-frj0LPzX3QCjIGrcGvMtMcxfWGALIyO-WUjWNx3vsiz0YZVa2r5XA"
                />
                <h3 className="font-headline-md text-headline-md">Windsurf Analysis</h3>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-secondary shadow-sm">
                <h4 className="font-bold text-label-sm uppercase mb-4 text-secondary">Strengths</h4>
                <ul className="space-y-3 font-body-md text-on-surface-variant">
                  {[
                    "Flow mode offers unparalleled persistent context during complex tasks.",
                    "Faster terminal and shell integration than any competitor.",
                    "Deeply integrated debugging and unit test generation.",
                  ].map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-green-600 text-[18px] mt-1">check_circle</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-error shadow-sm opacity-80">
                <h4 className="font-bold text-label-sm uppercase mb-4 text-error">Trade-offs</h4>
                <ul className="space-y-3 font-body-md text-on-surface-variant">
                  {[
                    "Newer ecosystem means fewer community extensions.",
                    "UI can feel slightly busier than Cursor's minimalist approach.",
                  ].map((s) => (
                    <li key={s} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-error text-[18px] mt-1">cancel</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Pricing */}
          <section className="mb-20">
            <h2 className="font-headline-lg text-headline-lg mb-8">Pricing Strategy</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="border border-outline-variant p-8 rounded-xl relative overflow-hidden bg-white">
                <div className="absolute top-0 right-0 bg-outline-variant text-on-surface text-[10px] font-bold px-4 py-1 rotate-45 translate-x-4 translate-y-2 uppercase">
                  Standard
                </div>
                <h4 className="font-headline-md text-headline-md mb-2">Cursor Pro</h4>
                <p className="text-secondary font-bold text-headline-md mb-6">
                  $20<span className="text-body-md font-normal text-on-surface-variant">/mo</span>
                </p>
                <ul className="space-y-4 font-body-md text-on-surface-variant mb-8">
                  {["2000 fast requests / mo", "Unlimited slow requests", "Claude 3.5 Sonnet access"].map((s) => (
                    <li key={s} className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">done</span> {s}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded border border-primary font-bold text-primary hover:bg-primary hover:text-on-primary transition-all">
                  Choose Cursor
                </button>
              </div>
              <div className="border-2 border-secondary p-8 rounded-xl relative overflow-hidden bg-white">
                <div className="absolute top-0 right-0 bg-secondary text-on-secondary text-[10px] font-bold px-4 py-1 rotate-45 translate-x-4 translate-y-2 uppercase">
                  Best Value
                </div>
                <h4 className="font-headline-md text-headline-md mb-2">Windsurf Pro</h4>
                <p className="text-secondary font-bold text-headline-md mb-6">
                  $20<span className="text-body-md font-normal text-on-surface-variant">/mo</span>
                </p>
                <ul className="space-y-4 font-body-md text-on-surface-variant mb-8">
                  {["Truly unlimited agentic flow", "Premium Codeium models", "Native MCP integration"].map((s) => (
                    <li key={s} className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-secondary">done</span> {s}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded bg-secondary text-on-secondary font-bold hover:opacity-90 transition-all shadow-lg">
                  Choose Windsurf
                </button>
              </div>
            </div>
          </section>

          {/* Verdict */}
          <section className="mb-20 bg-primary-container text-on-primary-fixed p-10 rounded-2xl border border-outline">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-secondary-fixed text-[40px]">gavel</span>
              <h2 className="font-headline-lg text-headline-lg text-white">Final Verdict: Which IDE Should You Use?</h2>
            </div>
            <div className="prose prose-invert max-w-none font-body-lg text-primary-fixed leading-relaxed">
              <p className="mb-6">
                While both tools are transformative, the choice depends on your specific workflow.
                **Cursor** remains the gold standard for developers who prioritize the UI/UX of VS Code
                and need the absolute best fine-tuning of Claude 3.5 Sonnet. Its &quot;Composer&quot;
                mode is elegant and predictable.
              </p>
              <p className="mb-6">
                However, **Windsurf** is the better choice for &quot;Full-Stack Agency.&quot; If you find
                yourself frequently using the terminal, running complex refactors across dozens of
                files, or needing a tool that can truly think several steps ahead without manual
                prompting at every turn, Windsurf&rsquo;s **Flow mode** represents the current
                state-of-the-art.
              </p>
              <div className="bg-white/5 p-6 rounded-lg border border-white/10 mt-8">
                <h4 className="text-white font-bold mb-2">The Recommendation:</h4>
                <p>
                  If you are an individual pro dev, stick with **Cursor**. If you are building complex
                  distributed systems or need deep terminal automation, move to **Windsurf**.
                </p>
              </div>
            </div>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-12">
          <div className="bg-surface-container-high p-6 rounded-xl border border-outline-variant">
            <h3 className="font-headline-md text-headline-md mb-2">Get the Stack</h3>
            <p className="font-body-md text-on-surface-variant mb-6">The weekly guide to technical AI workflows.</p>
            <input
              className="w-full p-3 mb-4 rounded border border-outline-variant bg-surface"
              placeholder="email@example.com"
              type="email"
            />
            <button className="w-full py-3 bg-primary text-on-primary font-bold rounded hover:opacity-90">
              Subscribe
            </button>
          </div>

          <div>
            <h4 className="font-bold text-label-sm uppercase mb-6 text-on-surface-variant">Related Tutorials</h4>
            <div className="space-y-6">
              {[
                {
                  title: "Mastering Windsurf: From Zero to Agentic Hero",
                  alt: "Multi-monitor workspace showing code, lit by cold blue light.",
                  src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvNXGAXt5VYPiZHDuT9KO6i0gE6f8lGy15Zcq-85oF7wMWU00wz77aIAUYqZ4xx8E9r2Cby4r35cPGyWvqDHMgdVaoQUL4RiSQNLrXsqPrOo7lrvOOMXAAG6SIqBHqXok5w7YidYSYMXMCOjd6iVdcDlXKJn_Mg5HiaSZxcJNSZ-m9IVODhOwAXMrlcuqMa3XL8BkfbLvhl4Kr1AfHTo4wmHhHzVD4aEbcT3AcL-Cis3N-YYv8hoLHFtB3qvnc9suo9IJyPKxbKNk",
                },
                {
                  title: "Setting up .cursorrules for React Projects",
                  alt: "Colorful syntax-highlighted code on a dark-mode screen.",
                  src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3WFOzVC3CpIJ7SGD0T96xzNEa7OdxDxaGsBBmYOGvJbILsqMMqbXIcJGsEzK99_PNssnwD2tjb28LJr79lDzVJYv0H63CzODcbpMc_tLEtl6tSIyozcdLL4FR8ovjqd0BhlDhs_uJGg09zmlVz-DJPTMnBHh2PMWL8PKDTPLGYvuJMbvpoAla_E96d8OM4pqE7Pllq5EXlmnDOrk48liJPL6k5xp_c7EGEaxYihz5wySlfFYnUgZX_nLGiGnK2hStkLMeEINsNvc",
                },
              ].map((t) => (
                <Link key={t.title} className="group block" href="/article">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full aspect-video object-cover rounded mb-3 group-hover:opacity-90"
                    alt={t.alt}
                    src={t.src}
                  />
                  <h5 className="font-bold font-body-md leading-tight group-hover:text-secondary transition-colors">
                    {t.title}
                  </h5>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-label-sm uppercase mb-6 text-on-surface-variant">AI Engineering Stack</h4>
            <ul className="space-y-4">
              {[
                { code: "RE", name: "Replit Agent", sub: "Fast Prototyping" },
                { code: "CO", name: "Copilot", sub: "The Industry Standard" },
                { code: "AN", name: "Anyscale", sub: "LLM Infrastructure" },
              ].map((it) => (
                <li key={it.code} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-surface-container-highest rounded flex items-center justify-center font-bold text-[10px]">
                    {it.code}
                  </div>
                  <div>
                    <p className="font-bold text-body-md">{it.name}</p>
                    <p className="text-label-sm text-on-surface-variant">{it.sub}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </main>
    </SiteShell>
  );
}
