/**
 * not-found — 404 recovery hub.
 *
 * Static port of stitch-screens/error-404-recovery-hub_559e9e5a.html (<main> body),
 * wrapped in the shared SiteShell. Rendered by Next.js App Router for any
 * unmatched route.
 *
 * Fidelity notes: external CDN image src preserved (data-alt -> alt); search and
 * newsletter are presentational only; "Return to Homepage" links to "/" via
 * next/link; the source's Cmd+K script is omitted (kept static).
 */

import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";

const TRENDING = [
  {
    tag: "Claude",
    tagBg: "bg-secondary text-on-secondary",
    title: "Mastering Claude 3.5 Sonnet",
    body: "Learn advanced prompt chaining and context window optimization for the latest Opus models.",
    read: "12 MIN READ",
    alt: "Glowing cobalt-blue neural network nodes in a bright, technical visualization.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDceUCV6Jy20d2idAB5nv0yOtQlv33qx0uNny5eR1h0rJnY8n9bIksK0W89XjS3XiLpWEPa6muP7qg2G11_qjZ3C63JGHV2xpEy9nUZZ8bz57IK5iW6HUM3etnqHJRPP6z46Bnx7Y79zrGvH0T3SCV_dq8S-ml4XsgkPIpcXs1G_5RwoRWk296EDiYCcsnUtZiqAgKHKn6S8WNCvG8dnyAO0vweBArc7NqyMwEh4ZXnRyVNCzBFE3TnMgMMpYXyblPGx_YhgXNX0y8",
  },
  {
    tag: "Workflow",
    tagBg: "bg-tertiary-container text-on-tertiary-container",
    title: "Cursor Secrets Revealed",
    body: "Elevate your IDE experience with hidden keyboard shortcuts and MCP integration strategies.",
    read: "08 MIN READ",
    alt: "Dark terminal screen displaying formatted code in electric blue and slate tones.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuATLmAqYPzxSu6LSwxPjafjVEzJ0tls3m0y9u_tGJFljusc6BNkq1hstgK4FxnV4sWbXK90CnaP0KvKaG6EmWL8__dWN0dwwBU7I8G7uqXFVZtroNjz-jj1G7IJy1EmhaaeeWW2R1Cn0tftPkj3ICreEj6ngNs4IcNcQCflgo_gOZY7pXQBayTgxNwJBtAgMetz4I6Sz2qGTha1v4v1Z2CzzvFjq_avVxRCn4enFS_1WTkJspMV795Yvc4ZiEGq0tJTzncv0BaPKPM",
  },
  {
    tag: "Infrastructure",
    tagBg: "bg-secondary-container text-on-secondary-container",
    title: "MCP Server Setup Guide",
    body: "Deploy your own Model Context Protocol servers for enhanced LLM tool-calling capabilities.",
    read: "15 MIN READ",
    alt: "Futuristic server room corridor with glowing blue indicator lights.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzcwp3XEr_F0q32T-4J0Nm61egeDGCb4lbszP8SHxUXeWfSMCQCovuJEBMaM40L3sMapG1akDhXT7L5YjcQ9YvekysJglWEVTWYqwdTgk3ujVpHOxFELQsQ88e_4AidKkF2H798cJyqwN0Yt3t_jg-UBB3Xy8LldOvXnb4t6wu2QVsCBQYA4eudq8i1Y9fWYmaA4rM3_n_oq4K1pqFZwSdj_JMly_HrtUfJLRFDWNm4XwwjYDalNHKmjJAVZaVYy-Tl_khQAEbYFs",
  },
];

const DIRECTORY = [
  { icon: "smart_toy", label: "Claude" },
  { icon: "code_blocks", label: "Cursor" },
  { icon: "terminal", label: "MCP Hub" },
  { icon: "bolt", label: "AI Coding" },
  { icon: "settings_input_component", label: "Automation" },
];

export default function NotFound() {
  return (
    <SiteShell>
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="relative min-h-[716px] flex flex-col items-center justify-center text-center px-margin-mobile md:px-margin-desktop overflow-hidden border-b border-outline-variant">
          <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-[radial-gradient(circle_at_center,_#dbe1ff_0%,_transparent_70%)]"></div>
          </div>
          <div className="relative z-10 max-w-4xl">
            <span className="font-label-sm text-secondary bg-secondary-fixed/30 px-3 py-1 rounded-full uppercase tracking-widest mb-6 inline-block">
              System Status: Error 404
            </span>
            <h1 className="font-headline-xl text-headline-xl text-primary mb-6">404: Stack Overflow</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">
              The workflow you&apos;re looking for has been deprecated or moved to a new directory. Our
              neural links couldn&apos;t resolve the path you requested.
            </p>
            <div className="relative max-w-xl mx-auto mb-10">
              <div className="flex items-center tech-border bg-surface-container-lowest px-4 py-3 rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-secondary/20 transition-all">
                <span className="material-symbols-outlined text-outline mr-3">search</span>
                <input
                  className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder-outline font-body-md"
                  placeholder="Try searching for a tutorial or tool..."
                  type="text"
                />
                <kbd className="hidden md:inline-flex items-center gap-1 border border-outline-variant bg-surface-container-low px-2 py-0.5 rounded text-[10px] text-outline font-sans">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-gutter">
              <Link
                className="bg-primary text-on-primary px-8 py-4 rounded font-label-sm font-bold uppercase transition-all hover:opacity-90 active:scale-95 w-full sm:w-auto"
                href="/"
              >
                Return to Homepage
              </Link>
              <a
                className="flex items-center gap-2 text-primary font-bold font-label-sm uppercase hover:underline underline-offset-8 decoration-2 decoration-secondary/50 transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-lg">help</span>
                Contact Support
              </a>
            </div>
          </div>
        </section>

        {/* Trending Tutorials */}
        <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary">Trending Tutorials</h2>
              <p className="text-on-surface-variant mt-2">Resume your learning journey with our most popular AI guides.</p>
            </div>
            <Link className="hidden md:flex items-center gap-2 text-secondary font-bold font-label-sm uppercase border-b-2 border-secondary/20 pb-1 hover:border-secondary transition-all" href="/article">
              View Library <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {TRENDING.map((c) => (
              <Link
                key={c.title}
                href="/article"
                className="block group tech-border bg-surface-container-lowest overflow-hidden transition-all duration-300 hover:-translate-y-1 glow-hover"
              >
                <div className="aspect-video relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt={c.alt}
                    src={c.src}
                  />
                  <span className={`absolute top-4 left-4 ${c.tagBg} text-[10px] font-bold px-2 py-1 uppercase tracking-tighter`}>
                    {c.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-headline-md text-headline-md mb-2 group-hover:text-secondary transition-colors">{c.title}</h3>
                  <p className="text-on-surface-variant font-body-md line-clamp-2">{c.body}</p>
                  <div className="mt-4 pt-4 border-t border-outline-variant flex justify-between items-center text-label-sm font-bold text-outline">
                    <span>{c.read}</span>
                    <span className="material-symbols-outlined text-secondary">bolt</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Global Directory */}
        <section className="bg-surface-container-low py-20 border-y border-outline-variant">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <h2 className="font-headline-md text-headline-md text-primary mb-8 text-center uppercase tracking-widest">
              Global Directory
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-base">
              {DIRECTORY.map((d) => (
                <Link
                  key={d.label}
                  className="tech-border bg-surface-container-lowest p-8 flex flex-col items-center justify-center transition-all hover:bg-primary-container group"
                  href="/category"
                >
                  <span className="material-symbols-outlined text-secondary mb-4 text-3xl group-hover:text-on-primary-container">
                    {d.icon}
                  </span>
                  <span className="font-label-sm font-bold uppercase group-hover:text-on-primary-container">{d.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto text-center">
          <div className="tech-border bg-surface-container-lowest p-12 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 blur-3xl rounded-full"></div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">The Stack Dispatch</h2>
            <p className="text-on-surface-variant font-body-md mb-8 max-w-lg mx-auto">
              Don&apos;t lose your flow. Get the latest AI workflows and automation tutorials delivered
              to your terminal inbox weekly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                className="flex-grow tech-border px-4 py-3 rounded bg-surface focus:ring-2 focus:ring-secondary/50 font-body-md outline-none"
                placeholder="email@flowstack.ai"
                type="email"
              />
              <button className="bg-primary text-on-primary px-8 py-3 rounded font-label-sm font-bold uppercase transition-all hover:bg-secondary" type="button">
                Join
              </button>
            </div>
            <p className="mt-6 text-label-sm text-outline uppercase tracking-tighter">Zero Spam. High Precision. Technical Focus.</p>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
