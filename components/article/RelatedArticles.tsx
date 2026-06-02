import Link from "next/link";

/**
 * "Related Technical Guides" section at the foot of the article.
 *
 * Source of truth: stitch-screens/desktop-article-page-master_469051e6.html
 * (the `<section class="mt-20">` block). Ported verbatim.
 * External image src preserved; source `data-alt` mapped to `alt`.
 */

const RELATED = [
  {
    category: "Architecture",
    title: "Building Scalable Micro-Services with Anthropic API",
    alt: "Close-up of a motherboard with glowing gold circuits and microchips in a dark tech environment.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkYPqJzbn9TBRA91aWyimx4YNu7Hyny707ZhT1GIXqsMk3eQwQuVpNG_GZIyIk8yilSzWi37DiCx1IchkM9cXPQzbjqjx46Cmo82rAtUWNy1wDBfwjgGLEhQh4X6xeFiBb6F9OXNTjTFHVFrAEPyo64AmLuu7fopTlD_I7LtJQeBYYuaoB6HVLYn-LQLneGY6-v4fkN1g4i-bSwh0eSmPaYKSt3fBx5JP0O-cfPVkpR2rEh1Zb7fYU3_7gKDTIyz6HDc-mr5J_ouQ",
  },
  {
    category: "Development",
    title: "Why Windsurf is the Future of Developer Productivity",
    alt: "Macro photograph of code on a monitor with neon green and blue syntax highlighting reflected in dark glass.",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_HbVrJco6-CUAzL0WqqcFaC4Ftk-AUAMbPjGTXixzJye4l4fSViZUyqXgOfIl4OfOiPIXYJG8TMsU5IBkDsokDih0aX-GrOYBhTrj6DKBMZlJ6E1c0-I0R-hw7DvcL2Wk6bpfSyFLls7IgubHptK3hpse2JbN5pJQsY-XJ-yoSK-onT62AB4npZNfX1GpqpGc_Kdal42Flenk6vi28oX5d1Sf3EUH0-HoWRGLqNuVn6VPHR728QORtJcCdzM_Bns1P8p7UhbsjJ0",
  },
];

export default function RelatedArticles() {
  return (
    <section className="mt-20">
      <h3 className="font-headline-md text-headline-md mb-8 border-b border-primary pb-4 inline-block">
        Related Technical Guides
      </h3>
      <div className="grid md:grid-cols-2 gap-gutter">
        {RELATED.map((item) => (
          <Link key={item.title} href="/article" className="group cursor-pointer block">
            <div className="aspect-video bg-surface-container-high border border-outline-variant overflow-hidden mb-4 relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                alt={item.alt}
                src={item.src}
              />
            </div>
            <p className="font-label-xs text-label-xs text-secondary uppercase font-bold mb-2">
              {item.category}
            </p>
            <h4 className="font-headline-md text-[20px] leading-tight group-hover:text-secondary transition-colors">
              {item.title}
            </h4>
          </Link>
        ))}
      </div>
    </section>
  );
}
