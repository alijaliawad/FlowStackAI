import Link from "next/link";

/**
 * "Core Tech Categories" section.
 *
 * Source of truth: stitch-screens/desktop-homepage-master_7cf7dfcb.html
 * ("Categories & Categories Grid"). Left column: category nav buttons. Right
 * column: three guide cards. Markup, classes and copy preserved verbatim.
 *
 * Plain <img> with source src preserved; `data-alt` mapped to `alt`.
 */

const CATEGORIES = [
  "Large Language Models",
  "Agentic Workflows",
  "Vector Databases",
  "Deployment & Ops",
];

const GUIDES = [
  {
    kicker: "Technical Guide",
    title: "Setting up your Local MCP Server",
    body: "A step-by-step guide to hosting your own Model Context Protocol server for private tool usage.",
    alt: "Modern workstation top-down view with a backlit mechanical keyboard and a code editor on a monitor.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA55CopbjHzB4s3W4shzDYnBp9ns_4qtF8ybUO_65Bf140Mt7TiGwPQKQepWuySXR4n5vCjuMwKE6-qiNcKRUIPlg4GvB2nfjiJmb5YGlDVnZ7xcpZYncJ96m0CkNPjVvKdC1Hv7U1NwyWKQuovhvF258JxO-qHEZVG5M01onov8Y1r36jMZCCmLwTvrMiPfolNpbmqjRB4fAX65gNYamee9HZk0PnTjnzEXQ3cj0OOnkZsHXAUdT7O1kyCye83B15fydX-LE-nL1g",
  },
  {
    kicker: "Tutorial",
    title: "Fine-tuning Llama 3 for Custom Workflows",
    body: "Instructional guide on low-rank adaptation techniques for specific industrial automation tasks.",
    alt: "Macro shot of a microchip processor with intricate circuit patterns lit by cool blue light.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrIAk-6iGornlWdZf6zA3MlkvuGd2Kcmm-xTb4TSwx21N9zd024s-Nnnp3KUPdqqvER_htWgah8rAVAR5ayHgLIT5CgjHihcKqkUqVmN-JJT8FjConiuTYPNmTUKS41en8HYgxQqZu2i_9ihYCfzyJIistoMw98jyL7agjW5LNeWpgv6gUq6-02X0fbk7hlpFWsayOReUfFidgteIUPmIVCe1biCF9a7pCyrbdNUg0H-HvNk-XXNfSIzoNs_eUY5NmIfj33DfPDe4",
  },
  {
    kicker: "Blueprints",
    title: "Scaling Pinecone for 1B+ Vectors",
    body: "Production-ready patterns for handling massive vector indices without latency degradation.",
    alt: "Expansive data center server room with rows of racks and blue status LEDs receding into the distance.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-Ivh62sCogQEFmSes3IRmjP3cJNLbboEQ7G1kJtMdyUImpvtbIMYavPbvVeSSTsFtkzDPARLmAURXB401ORB6-u-N8jBwZCd4TWceaHKx4puShs9ED5uSm_a4cNLFci7XVPaZxxrbJoNNlnEVsJummJ6SkmpPjNfX6fKgqdSrppsIgulbjd5M96ru0EYWgV5GoyLdve0XZaoBl0C-oC9EBQjYOJzc4UOO7PidZ78YEf4_tm0_aEOXZd50NHjUg245fSk2ddOYrzg",
  },
];

export default function CategoriesSection() {
  return (
    <section className="bg-surface-container-low py-24">
      <div className="px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <h2 className="font-headline-lg text-headline-lg mb-4">
              Core Tech Categories
            </h2>
            <p className="text-on-surface-variant mb-8">
              Navigate the stack by vertical. Each section contains specialized
              docs and code samples.
            </p>
            <div className="space-y-4">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat}
                  href="/category"
                  className="w-full text-left p-4 bg-surface flex items-center justify-between group hover:bg-primary hover:text-on-primary transition-all"
                >
                  <span className="font-bold font-label-sm uppercase">{cat}</span>
                  <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity">
                    chevron_right
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {GUIDES.map((guide) => (
              <div
                key={guide.title}
                className="bg-surface p-1 border border-outline-variant flex flex-col h-full group"
              >
                <div className="aspect-video bg-surface-container-high overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all"
                    alt={guide.alt}
                    src={guide.src}
                  />
                </div>
                <div className="p-6">
                  <span className="text-label-xs font-label-xs text-on-surface-variant uppercase tracking-widest block mb-2">
                    {guide.kicker}
                  </span>
                  <h4 className="font-headline-md text-[20px] leading-tight mb-4 group-hover:text-secondary transition-colors">
                    {guide.title}
                  </h4>
                  <p className="text-body-md text-on-surface-variant mb-6">
                    {guide.body}
                  </p>
                  <Link
                    className="text-label-sm font-label-sm font-bold border-b-2 border-primary pb-1"
                    href="/article"
                  >
                    Read Guide
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
