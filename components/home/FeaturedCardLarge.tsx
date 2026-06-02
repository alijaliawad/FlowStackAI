/**
 * Large primary bento card (Featured Intelligence).
 *
 * Source of truth: stitch-screens/desktop-homepage-master_7cf7dfcb.html
 * ("Large Primary Card" — col-span-12 lg:col-span-8).
 *
 * Ported verbatim. The external image src is preserved from source; the source's
 * `data-alt` description is used as the React `alt` attribute (required a11y fix).
 * A plain <img> is used (not next/image) to avoid remote-host config and keep
 * the markup faithful to source.
 */

import Link from "next/link";

const IMG_SRC =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC_UVXUXW0d8xhs60xaUP8jhJK3g58m3std-1Aw8TKO8kqd-M5nYEj07MHf9uqsXlB_ekgXjhXo3pvEKvVfwok36bySFPDKAMbKjfC8NSbQCy3OWP3j_yLpzY9kPPvHEKfSXERSUG9ZQDPQIg5pHEd6a0OlCodcFwE9NNLapY-s53DSl81e8o_ZwvLU-tHdi5nmvyiKLNvnCvLPPQfVgTj05Z7ntDvNBQkJemCOQZE_GIdEIqKJx3sr2q7IdboA6Xd39c5cwdgQZ-o";

export default function FeaturedCardLarge() {
  return (
    <Link
      href="/article"
      className="col-span-12 lg:col-span-8 group relative block aspect-[16/9] overflow-hidden border border-outline-variant bg-surface-container-low transition-all hover:shadow-xl"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        alt="Interconnected neural network nodes with glowing cyan data flows in a high-contrast technical visualization."
        src={IMG_SRC}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-transparent opacity-80" />
      <div className="absolute bottom-0 left-0 p-10 max-w-2xl">
        <div className="flex gap-3 mb-4">
          <span className="bg-secondary text-white px-3 py-1 font-label-sm text-label-sm uppercase font-bold tracking-tighter">
            Blueprint
          </span>
          <span className="bg-surface-container-lowest text-on-surface px-3 py-1 font-label-sm text-label-sm uppercase font-bold tracking-tighter">
            15 Min Read
          </span>
        </div>
        <h3 className="font-headline-lg text-headline-lg mb-4 text-on-surface drop-shadow-sm">
          Architecting Multi-Agent RAG Pipelines with MCP
        </h3>
        <p className="text-on-surface-variant font-body-md text-body-md line-clamp-2">
          How to leverage Model Context Protocol to synchronize memory across
          distributed LLM worker nodes for large-scale enterprise data
          extraction.
        </p>
      </div>
    </Link>
  );
}
