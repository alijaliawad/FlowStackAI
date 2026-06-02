import Link from "next/link";
import FeaturedIntelligenceHeader from "./FeaturedIntelligenceHeader";
import FeaturedCardLarge from "./FeaturedCardLarge";

/**
 * "Featured Intelligence" full section: the existing header component wrapping
 * the bento grid (large primary card + two glass secondary cards + a two-up
 * info card row).
 *
 * Source of truth: stitch-screens/desktop-homepage-master_7cf7dfcb.html
 * ("Featured Bento Section"). Markup, classes and copy preserved verbatim.
 */

const SECONDARY_CARDS = [
  {
    icon: "terminal",
    title: "The Cursor Masterclass: Zero to Prod",
    body: "Optimizing your .cursorrules and environment indexing for maximum velocity in complex TypeScript repos.",
    metaIcon: "calendar_today",
    meta: "Oct 24, 2024",
  },
  {
    icon: "api",
    title: "Workflow Automation with Claude 3.5 Sonnet",
    body: "Building self-healing automation loops that detect and resolve upstream API breaking changes.",
    metaIcon: "visibility",
    meta: "12.4k views",
  },
];

const INFO_CARDS = [
  {
    num: "01",
    title: "Weekly Pulse",
    body: "Top 10 automation scripts trending on GitHub this week.",
  },
  {
    num: "02",
    title: "Docs Update",
    body: "New documentation for FlowStack's unified API layer.",
  },
];

export default function FeaturedIntelligence() {
  return (
    <FeaturedIntelligenceHeader>
      <div className="bento-grid">
        <FeaturedCardLarge />

        {SECONDARY_CARDS.map((card) => (
          <Link
            key={card.title}
            href="/article"
            className="col-span-12 md:col-span-6 lg:col-span-4 glass-card p-8 flex flex-col justify-between hover:border-secondary transition-colors cursor-pointer group"
          >
            <div>
              <div className="mb-6 h-12 w-12 bg-secondary/10 flex items-center justify-center border border-secondary/20">
                <span className="material-symbols-outlined text-secondary">
                  {card.icon}
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md mb-3 leading-tight group-hover:text-secondary transition-colors">
                {card.title}
              </h3>
              <p className="text-on-surface-variant font-body-md text-body-md">
                {card.body}
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between text-on-surface-variant">
              <span className="font-label-sm text-label-sm flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">
                  {card.metaIcon}
                </span>{" "}
                {card.meta}
              </span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                north_east
              </span>
            </div>
          </Link>
        ))}

        <div className="col-span-12 md:col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {INFO_CARDS.map((card) => (
            <div
              key={card.num}
              className="bg-surface-container p-6 border border-outline-variant/30 flex gap-6 items-start group hover:bg-surface-container-high transition-colors"
            >
              <div className="shrink-0 h-10 w-10 bg-primary flex items-center justify-center text-on-primary">
                {card.num}
              </div>
              <div>
                <h4 className="font-bold text-label-sm uppercase tracking-widest mb-1">
                  {card.title}
                </h4>
                <p className="text-body-md">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </FeaturedIntelligenceHeader>
  );
}
