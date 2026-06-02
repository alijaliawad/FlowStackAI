/**
 * "Featured Intelligence" section header.
 *
 * Source of truth: stitch-screens/desktop-homepage-master_7cf7dfcb.html
 * (the `<section class="py-24 px-margin-desktop ...">` header row, ABOVE the
 * `.bento-grid`).
 *
 * Ported verbatim — section wrapper spacing, title, subtitle and the
 * "View All Case Studies" link are preserved exactly. The card grid that
 * follows in the source is intentionally NOT included here.
 *
 * The component renders the section wrapper but leaves it open for the grid to
 * be added in a later step via `children`.
 */
import Link from "next/link";

export default function FeaturedIntelligenceHeader({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <section className="py-24 px-margin-desktop max-w-container-max mx-auto">
      <div className="flex items-end justify-between mb-12">
        <div className="max-w-xl">
          <h2 className="font-headline-lg text-headline-lg mb-2">
            Featured Intelligence
          </h2>
          <p className="text-on-surface-variant">
            Deep-dive technical architectures and automated blueprints validated
            by the FlowStack community.
          </p>
        </div>
        <Link
          href="/article"
          className="group flex items-center gap-2 font-label-sm text-label-sm text-secondary font-bold uppercase tracking-widest border-b border-transparent hover:border-secondary transition-all"
        >
          View All Case Studies
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
            arrow_forward
          </span>
        </Link>
      </div>
      {children}
    </section>
  );
}
