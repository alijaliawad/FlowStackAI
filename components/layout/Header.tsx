import Image from "next/image";
import Link from "next/link";
import mark from "@/public/logo/mark.png";

/**
 * Header / top navigation.
 *
 * Source of truth: stitch-screens/desktop-homepage-master_7cf7dfcb.html (<nav> region).
 * Markup, classes, links and labels are ported faithfully — no redesign.
 *
 * Two faithful adaptations only:
 *  - The brand uses the imported logo mark (/Logo -> public/logo/mark.png) beside
 *    the adaptive text wordmark, instead of text alone. The mark reads on both
 *    light and dark surfaces, preserving the editorial style in either theme.
 *  - The search input and icon buttons are presentational only; no search/auth
 *    logic is wired in (out of scope for this step).
 */

// Nav labels map to the closest available route. "Pricing" has no matching
// route yet, so it stays a presentational placeholder.
const NAV_LINKS = [
  { label: "Workflows", href: "/category", active: true },
  { label: "Blueprints", href: "/article" },
  { label: "Case Studies", href: "/comparison" },
  { label: "Tutorials", href: "/article" },
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/tools" },
];

export default function Header() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/95 dark:bg-surface/95 backdrop-blur-md border-b border-outline-variant/30 shadow-sm h-16">
      <div className="flex items-center justify-between px-margin-mobile md:px-margin-desktop h-full max-w-container-max mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src={mark}
              alt="FlowStack AI"
              priority
              className="h-8 w-8 object-contain"
            />
            <span className="text-headline-md font-headline-md font-bold text-primary dark:text-surface-container-lowest">
              FlowStack AI
            </span>
          </Link>
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const className = link.active
                ? "text-secondary dark:text-secondary-fixed-dim font-bold border-b-2 border-secondary font-label-sm text-label-sm h-16 flex items-center"
                : "text-on-surface-variant dark:text-on-surface-variant hover:text-secondary font-label-sm text-label-sm transition-colors";
              return link.href === "#" ? (
                <a key={link.label} href="#" className={className}>
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} href={link.href} className={className}>
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-surface-container px-3 py-1.5 rounded-lg border border-outline-variant/20 gap-3 group focus-within:border-secondary transition-all">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
              search
            </span>
            <input
              className="bg-transparent border-none focus:ring-0 p-0 text-label-sm font-label-sm w-48"
              placeholder="Search the stack..."
              type="text"
            />
            <span className="text-[10px] bg-surface-container-highest px-1.5 py-0.5 rounded text-on-surface-variant font-mono">
              ⌘K
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Toggle theme"
              className="p-2 hover:bg-surface-container-high/50 rounded-full transition-colors active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-on-surface-variant">
                dark_mode
              </span>
            </button>
            <button
              type="button"
              aria-label="Account"
              className="p-2 hover:bg-surface-container-high/50 rounded-full transition-colors active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-on-surface-variant">
                account_circle
              </span>
            </button>
          </div>
          <button
            type="button"
            className="bg-primary text-on-primary px-6 py-2 text-label-sm font-label-sm font-bold active:scale-[0.98] duration-200 uppercase tracking-wider"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
