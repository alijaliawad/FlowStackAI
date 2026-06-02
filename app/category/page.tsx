/**
 * /category — Claude category hub.
 *
 * Static port of stitch-screens/claude-category-hub_d261ff69.html (<main> body),
 * wrapped in the shared SiteShell. The source is a dark-theme page (bg-primary),
 * so the body is wrapped in a `bg-primary` container to preserve that look.
 *
 * Fidelity notes: external CDN image src preserved (data-alt -> alt); filter
 * tabs, search, pagination and newsletter are presentational only (no logic);
 * the source's scroll-spy / back-to-top scripts are omitted (kept static).
 */

import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Mastering Claude AI — Category Hub | FlowStack AI",
  description:
    "Deep dives into Claude 3.5 architecture, prompt patterns, MCP server setups, and enterprise API integration strategies.",
  alternates: { canonical: "/category" },
};

const FILTERS = ["All", "Prompt Engineering", "MCP Servers", "API Integration", "Case Studies"];

const ARTICLE_CARDS = [
  {
    tag: "TUTORIAL",
    title: "Building MCP Servers for Claude Desktop",
    body: "Step-by-step guide to extending Claude's capabilities with custom Model Context Protocol servers for local tool execution.",
    read: "8 Min Read",
    date: "Oct 22, 2024",
    alt: "High-performance workstation with code and data visualizations in a dark, cool-lit setting.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuACbFmSgCX2SRPThC3NpXQQbfBJbJRWmtA_cfl1r7S4FN6qZMsf5p9XOHhi7V4SjwQDaAqURj7hs0PGemP_noXpMu2wo8gKMZOvy7pHBQzLEQh53k7A-BO6_EWRtId2ioAXhU9EXSotiXfP4uPsVcwD_Q4GKhNgmyOIU4nHEBWfALN8XqDAwJf9mxNipyDhP6EgW8SK6SqSWk0xRcmWjQW9GdwysVVL-ppWoANasUbM-uXWLXfjVECVjvIC1MH-cSiqZk3atBZySQE",
  },
  {
    tag: "SETUP",
    title: "Claude API: Best Practices for Streaming",
    body: "Optimize your LLM applications with efficient streaming responses and token management using the Claude Anthropic SDK.",
    read: "12 Min Read",
    date: "Oct 20, 2024",
    alt: "Abstract digital data structures with violet and indigo highlights on a dark background.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlVE0p7V8CQxHv4usuvWIHSUzdhkUMhMt5E__HOjvI4-KbiJXZfuW-spwK7pvWbfaZxPUT4Sfmsd4jCUxQSF3t5U61YG1fa6z2rkn_dn4qqP5WG49I8PF1iLWi6BZDSLy9flmqL6g8He955lhnNRU9RU3tPGJedJ2U0wgT8KqKjVrU8V-PXI_y3dGP0P9p5QPutJ8cEkAah6ILBx7Eq2umK5LvLwIwwiEEjHfIegEl7JpD0vl5PNaKkk8LeU-0bfunv-oJCcrzOd8",
  },
  {
    tag: "WORKFLOW",
    title: "Automating Code Reviews with Claude",
    body: "Learn how to build an automated PR review pipeline using GitHub Actions and Claude 3.5 Sonnet's reasoning engine.",
    read: "10 Min Read",
    date: "Oct 18, 2024",
    alt: "Creative studio with a laptop displaying code, lit by soft blue ambient accents.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuG3sXPAXqcb6erkpNZqT8H0PTnm35f0n5QdsYsoN15cnrs1FqwTjkKAPkwM9GL6XbM28tKKI2DjKFC_5RuK04si4HMa5_f04uS0VyrkwF0gRUHcJQeSfdq9XIcU8NRv1iP6bgIY5GbB-N_TBqUp19oaFV82c8kBsjNSMgucgyuUNMIlpWHAFnzOhAH-Tr7nKKQsALfjQiMxUtpfy1Zfqid13C_vefinQBqUE7U4d5TRA4uFjjEZFXKAZiG1mnuTj3k81tWn6KsWc",
  },
  {
    tag: "ANALYSIS",
    title: "Claude vs GPT-4o: For Python Devs",
    body: "A data-driven comparison focusing on coding accuracy, latency, and context utilization in large-scale Python projects.",
    read: "14 Min Read",
    date: "Oct 15, 2024",
    alt: "Digital art of global network connectivity with glowing nodes over a dark planetary background.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUBgVKrNpVPb3DnD8wmNuGcVYsnVLPeG1f3Ctff8Ps6isLWruYnQr4BS071xB_Fx4WiRXFfXPpP-CNCT_3KfbzcfoDelIGT4CoJwfB26FNx61sVkyD98oTFG-fhy_QT23fS4XctsPY9HKeCVjDYdy35wlFHn-xHFQflrqy2whj-FxG9c0f_L01SF7W9u0yY7E5PZ63CwdSyQVYj3Mi7HXcnOcajSJgz5WDbnnOJGxxB3i8BtqixE83ezjHWxGKUWEVrNcR-NaXR1E",
  },
];

const TRENDING = [
  {
    title: "Prompt Engineering: Chain of Thought in Claude",
    meta: "4.2k views • 2 days ago",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCu_eC4f2kUkqP9mWTqaWX8fELCeAdY5_Y9rCh3975pydemKR34bLfIKlbNc1mm2GXNdVK-19AXvMYHcv68MgV_kpD_AifxNYjkiOtaIHd1XzidnC5XVhdUoP1DPTfthMqcxO9IdLEHFfs2S7KLnQBVeWBraonWf4xlt2vvcNWlalhVLVt4d_jhMQjQyah0vn-rkQgDsPHHyqsGvn_65VdQrN1lad-9FtFNnra8vR3UYaI4RkUxkDKlb4jHiMPh97Yt8uOmVsttWEc",
  },
  {
    title: "Claude 3.5 System Prompt Leak Analysis",
    meta: "3.1k views • 5 days ago",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDG33WlcYJ0MbSHPOcaxGLr09Qkz_xwDoMwNgy6RqZYSSIHd4orRpBsG5hQi8GWTu3PhXAt0StFVZOLQudWHkedsLu7Jt2TNaRRqZn-BZjwy3CBiRRIF6azAPWj24MLFg9L0J3TPLKOiJ2N6-Y2cs94PkyCtGhC1z2zOY4FnPX2tGl935h7yoma5k--30b2iHGmnVJc9j_LeQ4DEsTM0q-9IEiHOsUiaLNlTDajStfTF_vKK6yqrPnA3yUptRmT42lQLCYNH8A_VVc",
  },
  {
    title: "Setting up the Claude MCP Browser tool",
    meta: "2.8k views • 1 week ago",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc1yQbR4gcG-HvWDEdLV31AJ4r7mhPv_9BH_5b7Xs-lILBy_zwWgT2wsTkKCVnH2cotyJq8UxRw6gx_0bMM7dMbsUbMM3qsNZikD7bsfVUloQQjpIqzCAkyCjvW8ylNxm_YVQwJUjJ9DykdzEqEukLD7xzTps3BjBLDbPdp-rBjGUDT_wlvj1N7xmb-oVEJ3izf5VnlVGDhbjejhGIjXsjy76rhCo4G2zJnAjLE_C5ds9G277AvKqz7RGveU5kn1wgLjfKRT8WCuo",
  },
];

const POPULAR_SEARCHES = ["Artifacts UI", "Context Window", "JSON Mode", "Latency", "Citations", "Anthropic Console"];

export default function CategoryPage() {
  return (
    <SiteShell>
      <div className="bg-primary selection:bg-secondary selection:text-white">
        <main className="min-h-screen">
          {/* Category Hero */}
          <header className="relative w-full h-[400px] flex items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent z-10"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover"
                alt="Cinematic AI data visualization with electric blue sparks on a dark navy palette."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8m3dnkC14YrU9QNXepxQKUjW-VKqU2nVyFYXSxtQASJpiKlp8DrOcZFGmGiOISdh_g4GTx5cXlcpbpXtN_FmWFhLhYLYMLIUzyRM0hYaShw3zr0XrS6GNKrYizA9OOlPZvw66hflC6dP5xWOiBVwghdmNJSFYq_JsGs9jJ3TAB5s-2IeF_bWS-866XKoG42ybI7DvYOYTYSQrZ0UUJ1XwWJU4rfyla_kJ8UEgrthV8-nnbb8KjcBfrSextwPoNQCsQ6ZBmZhY4iA"
              />
            </div>
            <div className="relative z-20 px-margin-desktop max-w-container-max mx-auto w-full">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 bg-secondary text-white font-label-sm text-label-sm uppercase tracking-widest mb-6">
                  Expertise Hub
                </span>
                <h1 className="font-headline-xl text-headline-xl text-white mb-4 text-gradient">
                  Mastering Claude AI
                </h1>
                <p className="text-surface-variant font-body-lg text-body-lg leading-relaxed">
                  Deep dive into the architecture, prompt patterns, and integration strategies for
                  Anthropic&apos;s Claude 3.5. From MCP server setups to enterprise API deployments,
                  discover technical authority in automation.
                </p>
              </div>
            </div>
          </header>

          {/* Filters & Search */}
          <section className="bg-inverse-surface/50 border-b border-outline/20 sticky top-16 z-40 backdrop-blur-md">
            <div className="px-margin-desktop max-w-container-max mx-auto w-full py-4 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
                {FILTERS.map((f, i) => (
                  <button
                    key={f}
                    className={
                      i === 0
                        ? "px-6 py-2 bg-secondary text-white font-label-sm text-label-sm rounded-full transition-all"
                        : "px-6 py-2 text-surface-variant hover:text-white font-label-sm text-label-sm rounded-full border border-outline/30 hover:border-secondary transition-all whitespace-nowrap"
                    }
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-80 group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-secondary transition-colors">
                  search
                </span>
                <input
                  className="w-full bg-primary border border-outline/20 rounded-lg pl-10 pr-4 py-2 text-white font-body-md focus:outline-none focus:border-secondary transition-all"
                  placeholder="Search Claude guides... [Cmd+K]"
                  type="text"
                />
              </div>
            </div>
          </section>

          {/* Content Layout */}
          <div className="px-margin-desktop max-w-container-max mx-auto w-full grid grid-cols-12 gap-gutter py-12">
            {/* Left Sidebar */}
            <aside className="hidden lg:flex flex-col col-span-3 gap-8">
              <div className="bg-inverse-surface/30 p-6 rounded-xl border border-outline/10">
                <h3 className="font-headline-md text-headline-md text-white mb-6">Discovery</h3>
                <nav className="flex flex-col gap-2">
                  <a
                    className="flex items-center gap-3 p-3 text-primary-fixed bg-secondary/20 rounded-xl font-bold transition-all"
                    href="#"
                  >
                    <span className="material-symbols-outlined">trending_up</span>
                    Trending
                  </a>
                  {[
                    { icon: "schedule", label: "Recent" },
                    { icon: "star", label: "Popular" },
                    { icon: "auto_awesome", label: "Staff Picks" },
                  ].map((it) => (
                    <a
                      key={it.label}
                      className="flex items-center gap-3 p-3 text-surface-variant hover:bg-inverse-surface/50 rounded-xl transition-all"
                      href="#"
                    >
                      <span className="material-symbols-outlined">{it.icon}</span>
                      {it.label}
                    </a>
                  ))}
                </nav>
                <button className="w-full mt-8 py-3 bg-secondary text-white font-headline-md text-[16px] rounded-lg hover:brightness-110 transition-all">
                  Submit Workflow
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="col-span-12 lg:col-span-9 flex flex-col gap-12">
              {/* Featured Article */}
              <Link
                href="/article"
                className="block relative group cursor-pointer overflow-hidden rounded-xl h-[480px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt="Futuristic processor with glowing neural pathways in a sleek dark aesthetic."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuADVpwilzEA7hEP79dz8Azxo0zKiYg2qtnBuyH9t1WX6FU022K68v4uKknhVcM6OHUFMx2YY3FaqesDt7t0hOWwxQKlnI98QNNmGyoPasnvtYDN0tTfqcU8E92dyKjSDEFXocKVPARxhdG4zdR_kCaXKBuK_fW3F2h_lM0PF_Di7JF5yiLf9xly52kJVBChuB7LcjWl8DmAjPcsqpwIm9ZM4khK4pyBfT74md_FRoJPGvT0iB3MG6_bs2QH_KfJ13CrgRhCDl_Kvvc"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-10 w-full">
                  <span className="inline-block px-3 py-1 bg-tertiary-fixed text-tertiary-container font-label-sm text-label-sm mb-4">
                    PREMIUM GUIDE
                  </span>
                  <h2 className="font-headline-xl text-headline-xl text-white mb-4 group-hover:text-secondary transition-colors">
                    The Ultimate Guide to Claude 3.5 Sonnet for Developers
                  </h2>
                  <p className="text-surface-variant font-body-lg text-body-lg mb-6 max-w-2xl line-clamp-2">
                    Master the new architectural changes in Sonnet 3.5. Learn how to leverage the 200k
                    context window and improved coding capabilities for enterprise automation.
                  </p>
                  <div className="flex items-center gap-6 text-outline font-label-sm text-label-sm">
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined">timer</span> 15 Min Read
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined">calendar_today</span> Oct 24, 2024
                    </span>
                  </div>
                </div>
              </Link>

              {/* Article Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {ARTICLE_CARDS.slice(0, 2).map((c) => (
                  <ArticleCard key={c.title} {...c} />
                ))}

                {/* Newsletter CTA */}
                <div className="col-span-1 md:col-span-2 bg-secondary-container p-10 rounded-xl flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10">
                  <div className="max-w-lg">
                    <h3 className="font-headline-lg text-headline-lg text-on-secondary-container mb-2">
                      Claude Newsletter
                    </h3>
                    <p className="text-on-secondary-container/80 font-body-md text-body-md">
                      Get the latest Claude workflows, prompt libraries, and technical guides delivered
                      weekly to your inbox.
                    </p>
                  </div>
                  <div className="flex w-full md:w-auto gap-2">
                    <input
                      className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:bg-white/20 transition-all w-full md:w-64"
                      placeholder="email@example.com"
                      type="email"
                    />
                    <button className="bg-white text-secondary px-6 py-3 font-bold rounded-lg hover:bg-surface-bright transition-all whitespace-nowrap">
                      Join Now
                    </button>
                  </div>
                </div>

                {ARTICLE_CARDS.slice(2).map((c) => (
                  <ArticleCard key={c.title} {...c} />
                ))}
              </div>

              {/* Pagination */}
              <nav className="flex items-center justify-center gap-2 py-8 border-t border-outline/10">
                <button className="w-10 h-10 flex items-center justify-center text-outline hover:text-white transition-all">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="w-10 h-10 flex items-center justify-center bg-secondary text-white rounded-lg">
                  1
                </button>
                {["2", "3"].map((n) => (
                  <button
                    key={n}
                    className="w-10 h-10 flex items-center justify-center text-outline hover:text-white border border-outline/10 rounded-lg transition-all"
                  >
                    {n}
                  </button>
                ))}
                <span className="text-outline px-2">...</span>
                <button className="w-10 h-10 flex items-center justify-center text-outline hover:text-white border border-outline/10 rounded-lg transition-all">
                  12
                </button>
                <button className="w-10 h-10 flex items-center justify-center text-outline hover:text-white transition-all">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </nav>
            </div>

            {/* Right Sidebar */}
            <aside className="hidden xl:flex flex-col col-span-3 gap-10">
              <div className="sticky top-24 flex flex-col gap-10">
                <section>
                  <h4 className="font-headline-md text-[20px] text-white mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary">trending_up</span>
                    Trending Tutorials
                  </h4>
                  <div className="flex flex-col gap-6">
                    {TRENDING.map((t) => (
                      <a key={t.title} className="group flex gap-4" href="#">
                        <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-outline/10">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img className="w-full h-full object-cover" alt="" src={t.src} />
                        </div>
                        <div>
                          <h5 className="text-white font-label-sm group-hover:text-secondary transition-colors line-clamp-2">
                            {t.title}
                          </h5>
                          <p className="text-outline text-[12px] mt-1">{t.meta}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="font-headline-md text-[20px] text-white mb-6">Popular Searches</h4>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCHES.map((s) => (
                      <a
                        key={s}
                        className="px-3 py-1 bg-inverse-surface border border-outline/20 text-surface-variant rounded-md text-[14px] hover:border-secondary hover:text-white transition-all"
                        href="#"
                      >
                        {s}
                      </a>
                    ))}
                  </div>
                </section>

                <div className="bg-gradient-to-br from-secondary/40 to-primary-container p-6 rounded-xl border border-secondary/30">
                  <span className="text-white/60 font-label-sm uppercase tracking-widest text-[10px]">
                    Featured Resource
                  </span>
                  <h5 className="text-white font-headline-md text-[18px] mt-2 mb-4">
                    Claude Workflow Template Library
                  </h5>
                  <p className="text-white/80 text-[14px] mb-6">
                    Download 50+ pre-built system prompts and workflow structures for Claude 3.5.
                  </p>
                  <button className="flex items-center gap-2 text-white font-bold text-[14px] group">
                    Access Library
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </SiteShell>
  );
}

function ArticleCard({
  tag,
  title,
  body,
  read,
  date,
  alt,
  src,
}: {
  tag: string;
  title: string;
  body: string;
  read: string;
  date: string;
  alt: string;
  src: string;
}) {
  return (
    <Link
      href="/article"
      className="group flex flex-col bg-inverse-surface/20 rounded-xl border border-outline/10 overflow-hidden hover:border-secondary/50 transition-all"
    >
      <div className="h-56 overflow-hidden relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          alt={alt}
          src={src}
        />
        <span className="absolute top-4 left-4 px-3 py-1 bg-secondary text-white font-label-sm text-label-sm">
          {tag}
        </span>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-headline-md text-headline-md text-white mb-3 group-hover:text-secondary transition-colors">
          {title}
        </h3>
        <p className="text-surface-variant font-body-md text-body-md mb-6 flex-grow">{body}</p>
        <div className="flex justify-between items-center text-outline font-label-sm text-label-sm">
          <span>{read}</span>
          <span>{date}</span>
        </div>
      </div>
    </Link>
  );
}
