/**
 * Article sticky Table of Contents + sidebar ad placeholder.
 *
 * Source of truth: stitch-screens/desktop-article-page-master_469051e6.html
 * (the `<aside class="col-span-3 ...">` block). Ported verbatim.
 *
 * Note: the source's scroll-spy script (active-link highlighting) is omitted to
 * keep the page static; the anchor links still navigate to the section ids.
 */

const TOC_ITEMS = [
  { id: "introduction", label: "Introduction" },
  { id: "architectural-overview", label: "Architectural Overview" },
  { id: "coding-capabilities", label: "Advanced Coding Patterns" },
  { id: "comparison", label: "Cursor vs Windsurf Performance" },
  { id: "implementation", label: "Implementation Strategies" },
  { id: "conclusion", label: "Closing Thoughts" },
];

export default function ArticleTableOfContents() {
  return (
    <aside className="col-span-3 hidden lg:block">
      <div className="sticky sticky-toc flex flex-col gap-6">
        <div className="text-label-sm font-label-sm text-primary tracking-widest border-l-2 border-primary pl-4 mb-2">
          TABLE OF CONTENTS
        </div>
        <ul className="space-y-4 text-on-surface-variant font-label-sm text-label-sm">
          {TOC_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                className="hover:text-secondary transition-colors block border-l-2 border-transparent pl-4 hover:border-secondary"
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        {/* Sidebar Ad Placeholder */}
        <div className="mt-8 p-6 bg-surface-container-high border border-outline-variant">
          <p className="text-label-xs font-label-xs text-on-surface-variant uppercase mb-2">
            Advertisement
          </p>
          <h4 className="font-headline-md text-[18px] text-primary mb-4">
            Deploy Models in 60s
          </h4>
          <button className="w-full bg-secondary text-on-secondary py-2 font-label-sm text-label-sm active:scale-95 transition-all">
            Deploy Now
          </button>
        </div>
      </div>
    </aside>
  );
}
