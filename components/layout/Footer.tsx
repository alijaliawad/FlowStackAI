import Image from "next/image";
import Link from "next/link";
import mark from "@/public/logo/mark.png";

/**
 * Footer.
 *
 * Source of truth: stitch-screens/desktop-homepage-master_7cf7dfcb.html (<footer> region).
 * Markup, classes, columns, links and the status bar are ported faithfully.
 * Only adaptation: the brand wordmark is preceded by the imported logo mark.
 */

// Each link carries an href. Labels with no matching route stay "#" placeholders;
// content/article-type links point at /article.
const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Platform",
    links: [
      { label: "Features", href: "#" },
      { label: "API Reference", href: "#" },
      { label: "Status", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Tutorials", href: "/article" },
      { label: "Blueprints", href: "/article" },
      { label: "Editorial", href: "/article" },
      { label: "Community", href: "#" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press Kit", href: "#" },
      { label: "Support", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "License", href: "#" },
    ],
  },
];

const SOCIAL_ICONS = ["code", "terminal", "rss_feed"];

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-gutter py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="col-span-2">
          <Link href="/" className="flex items-center gap-2.5 mb-6 w-fit">
            <Image src={mark} alt="" aria-hidden className="h-7 w-7 object-contain" />
            <span className="font-headline-md text-headline-md font-extrabold text-primary dark:text-surface-container-lowest">
              FlowStack AI
            </span>
          </Link>
          <p className="text-on-surface-variant text-body-md font-body-md max-w-xs mb-8">
            Technical authority in the age of generative automation. Helping
            engineers master the next layer of the stack.
          </p>
          <div className="flex gap-4">
            {SOCIAL_ICONS.map((icon) => (
              <a
                key={icon}
                href="#"
                className="h-10 w-10 bg-surface-container flex items-center justify-center rounded-full text-on-surface-variant hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">{icon}</span>
              </a>
            ))}
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.heading} className="flex flex-col gap-4">
            <span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-widest">
              {col.heading}
            </span>
            {col.links.map((link) =>
              link.href === "#" ? (
                <a
                  key={link.label}
                  href="#"
                  className="text-on-surface-variant text-body-md hover:text-secondary transition-colors"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-on-surface-variant text-body-md hover:text-secondary transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        ))}
      </div>

      <div className="border-t border-outline-variant/30 py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-on-surface-variant font-label-sm text-label-sm">
          © 2024 FlowStack AI. Technical Authority in Automation.
        </span>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 text-green-600 font-label-sm text-label-sm font-bold uppercase tracking-widest">
            <span className="h-2 w-2 bg-green-600 rounded-full animate-pulse"></span>
            All Systems Operational
          </span>
        </div>
      </div>
    </footer>
  );
}
