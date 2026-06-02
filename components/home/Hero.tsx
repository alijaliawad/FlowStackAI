/**
 * Homepage Hero section.
 *
 * Source of truth: stitch-screens/desktop-homepage-master_7cf7dfcb.html
 * (the `<section class="relative h-[819px] ...">` block).
 *
 * Ported verbatim — markup, classes, copy, typography and spacing preserved.
 * Notes on fidelity:
 *  - The source hero has NO primary/secondary CTA buttons; the only interactive
 *    elements are the "Trending" pills and the scroll-down chevron. None were
 *    added.
 *  - Animations are limited to the two already in the source: the badge ping
 *    (animate-ping) and the bottom chevron (animate-bounce).
 *  - The empty `opacity-20` background layer is a placeholder in the source; it
 *    is kept to preserve layout, not redesigned.
 */

import Link from "next/link";

const TRENDING = ["Claude", "Cursor", "MCP", "AI Coding"];

export default function Hero() {
  return (
    <section className="relative h-[819px] flex flex-col items-center justify-center overflow-hidden bg-surface-bright">
      <div className="absolute inset-0 pointer-events-none opacity-20" />
      <div className="relative z-10 text-center max-w-4xl px-margin-mobile">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container/10 border border-secondary/20 text-secondary mb-8 rounded-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary" />
          </span>
          <span className="font-label-sm text-label-sm font-bold uppercase tracking-widest">
            New Release: MCP Integration v2.4
          </span>
        </div>
        <h1 className="font-headline-xl text-headline-xl mb-6 tracking-tighter leading-none">
          Mastering the <span className="text-secondary italic">Stack</span>
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">
          The definitive technical resource for engineers building at the
          intersection of LLMs, automated workflows, and complex AI
          orchestration.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-3">
            <span className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest">
              Trending:
            </span>
            <div className="flex gap-2">
              {TRENDING.map((tag) => (
                <Link
                  key={tag}
                  href="/category"
                  className="px-4 py-2 bg-surface-container-high rounded-full font-label-sm text-label-sm hover:bg-secondary hover:text-white transition-all"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 animate-bounce opacity-40">
        <span className="material-symbols-outlined text-4xl">expand_more</span>
      </div>
    </section>
  );
}
