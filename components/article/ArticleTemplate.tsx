import Link from "next/link";
import ArticleTableOfContents from "./ArticleTableOfContents";
import RelatedArticles from "./RelatedArticles";

/**
 * Desktop article page template.
 *
 * Source of truth: stitch-screens/desktop-article-page-master_469051e6.html
 * (the <main> content: breadcrumb, TOC sidebar, article body, related guides).
 * Markup, classes, copy, spacing and typography are ported verbatim.
 *
 * Fidelity / required-fix notes:
 *  - Rendered inside the shared SiteShell (Header + Footer) for site-wide
 *    consistency, rather than duplicating the article mockup's near-identical
 *    nav/footer variants.
 *  - External CDN image src values are preserved; the source `data-alt`
 *    descriptions are promoted to proper `alt` attributes.
 *  - The source's scroll-spy and Cmd+K scripts are omitted (kept static);
 *    anchor links to section ids still work.
 *  - `selection:*` styles from the source body are applied to the template root.
 */

const AUTHOR_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDTMNjBaPNR8cdLEU5HJyqCWx3Us2V3RJRGGWUp1xX8_1OE5QkC3_Wh-45u9VToK0PDPtY_xo51QkMovYVLR3EJp8hdPnQg3vK_FuwLZfPWTMnS4M0zlWCi2HT_J245k7og7OX1LM2_y2L6BCItO4x8z84V1Wq25DLLuEIYd0rGGrQ2rc-N4zvphoNnfI2GK6TjjrvyZ6k3NawQoGeBj-ENpzUin7V47XazHQ3TMr8p7IMH19EDpAHvF7x2v8Yvs8HuMjzzQ76Hors";

const HERO_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDd1NBfikDp1MLFKfdP-MQxhsw2BCXFrnx2OEmY0JtsGQJij_diz2OSbtLRyIrMiQ-D_xQ012xzscjxs0I3cz8AtDzFVCMcoxKkcB6A2uS0174q8oUobwi2cFMzWFOJS4ZfHfCeTe627yGY6_fKQXsSaFY5pYqxeM3jfwjCevtpWMY7KSI6I-BU9jGXX3xFx--V3QPIeDdSI7eUyLghoGF39z4TwDcYQ5WKRd2Nq7P5RSTtFbq8aR7VsQG8LAakKxMYGku4u3Eu7Hk";

// Code sample rendered as a string so JSX does not parse `<`, `>` or `${...}`.
const CODE_SAMPLE = `async function optimizeFlowStack(input: Buffer): Promise<FlowResult> {
  // Execute LLM-driven refinement with Sonnet 3.5
  const refinement = await Claude.refine({
    model: "claude-3-5-sonnet-20240620",
    max_tokens: 1024,
    temperature: 0,
    system: "You are a code optimizer. Return ONLY optimized JSON.",
    prompt: \`Refactor the following buffer: \${input.toString('base64')}\`
  });

  return JSON.parse(refinement.text);
}`;

export default function ArticleTemplate() {
  return (
    <main className="pt-24 pb-20 max-w-container-max mx-auto px-margin-desktop selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-8 text-label-sm font-label-sm text-on-surface-variant">
        <Link className="hover:text-secondary" href="/category">
          Tutorials
        </Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <Link className="hover:text-secondary" href="/category">
          AI Engineering
        </Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-secondary font-bold">Claude 3.5 Sonnet Guide</span>
      </nav>

      <div className="grid grid-cols-12 gap-gutter">
        <ArticleTableOfContents />

        <article className="col-span-12 lg:col-span-9 max-w-3xl">
          {/* Article header */}
          <header className="mb-12">
            <div className="mb-4">
              <span className="bg-secondary-fixed text-on-secondary-fixed-variant px-3 py-1 font-label-sm text-label-sm uppercase tracking-wider">
                Deep Dive
              </span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-primary leading-tight mb-6">
              Mastering Claude 3.5 Sonnet: The Technical Authority in Prompt
              Engineering
            </h1>
            <div className="flex items-center gap-6 py-6 border-y border-outline-variant/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="Marcus Thorne"
                    src={AUTHOR_IMG}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-label-sm text-label-sm text-primary font-bold">
                    Marcus Thorne
                  </p>
                  <p className="font-label-xs text-label-xs text-on-surface-variant uppercase">
                    Principal Architect
                  </p>
                </div>
              </div>
              <div className="h-8 w-px bg-outline-variant"></div>
              <div className="text-on-surface-variant">
                <p className="font-label-xs text-label-xs uppercase">Published</p>
                <p className="font-label-sm text-label-sm font-bold">Nov 12, 2024</p>
              </div>
              <div className="h-8 w-px bg-outline-variant"></div>
              <div className="text-on-surface-variant">
                <p className="font-label-xs text-label-xs uppercase">Updated</p>
                <p className="font-label-sm text-label-sm font-bold">2 hours ago</p>
              </div>
              <div className="ml-auto flex gap-2">
                <span className="material-symbols-outlined cursor-pointer hover:text-secondary">
                  share
                </span>
                <span className="material-symbols-outlined cursor-pointer hover:text-secondary">
                  bookmark
                </span>
              </div>
            </div>
          </header>

          {/* Prose body */}
          <div className="prose-content">
            <p id="introduction">
              Claude 3.5 Sonnet has emerged as the definitive standard for
              AI-assisted engineering. Unlike its predecessors, Sonnet offers a
              unique blend of high-velocity inference and deep contextual
              reasoning that rivals larger models. In this tutorial, we will
              explore how to push the boundaries of this model through systematic
              prompt layering and advanced context windows.
            </p>

            <div className="my-10 relative overflow-hidden h-[400px] border border-outline-variant group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                alt="Futuristic visualization of a neural network interface with glowing blue circuits in a dark server environment."
                src={HERO_IMG}
              />
              <div className="absolute bottom-4 left-4 bg-primary/80 backdrop-blur text-white px-4 py-2 text-label-sm">
                Fig 1.1 — Visualization of Claude 3.5 Latency-to-Token Ratio
              </div>
            </div>

            <h2 id="architectural-overview">Architectural Overview</h2>
            <p>
              The &quot;Technical Authority&quot; of Sonnet lies in its 200k token
              context window and its ability to handle multi-step reasoning
              without drifting. When building automation stacks, understanding
              the token priority system is crucial. Sonnet prioritizes
              instructions found in the &quot;system&quot; block with significantly
              higher weight than user-input tokens.
            </p>

            {/* Callout Card */}
            <div className="my-8 p-8 border-l-4 border-secondary bg-surface-container">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-secondary">info</span>
                <div>
                  <h4 className="font-label-sm text-label-sm text-secondary font-bold uppercase mb-2">
                    Pro Tip: System Message Optimization
                  </h4>
                  <p className="text-body-md text-on-surface">
                    Always define the &apos;persona&apos; within the first 50
                    tokens of the system message. For technical tasks, use
                    &apos;System Architect&apos; or &apos;Compiler&apos; as the
                    primary role to enforce syntax strictness.
                  </p>
                </div>
              </div>
            </div>

            <h2 id="coding-capabilities">Advanced Coding Patterns</h2>
            <p>
              When working with Sonnet in the IDE, the model excels at
              &quot;Differential Refinement.&quot; Instead of asking for a full
              rewrite, use technical shorthand to target specific functional
              blocks.
            </p>

            {/* Code Block */}
            <div className="my-8 rounded shadow-lg overflow-hidden border border-outline-variant">
              <div className="flex items-center justify-between px-4 py-2 bg-primary-container text-surface-container-lowest">
                <span className="text-label-sm font-label-sm">
                  typescript-implementation.ts
                </span>
                <span className="material-symbols-outlined text-[18px] cursor-pointer hover:text-secondary transition-colors">
                  content_copy
                </span>
              </div>
              <pre className="code-block p-6 text-[14px] leading-relaxed overflow-x-auto">
                <code>{CODE_SAMPLE}</code>
              </pre>
            </div>

            <h2 id="comparison">Cursor vs Windsurf Performance</h2>
            <p>
              The developer tool ecosystem is currently split between two titans
              of Claude integration. Our benchmarks show distinct advantages for
              both depending on the project scale.
            </p>

            {/* Comparison Table */}
            <div className="my-10 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-high border-y border-outline-variant">
                    <th className="p-4 font-label-sm text-label-sm uppercase">Feature</th>
                    <th className="p-4 font-label-sm text-label-sm uppercase">Cursor</th>
                    <th className="p-4 font-label-sm text-label-sm uppercase">Windsurf</th>
                  </tr>
                </thead>
                <tbody className="text-body-md text-on-surface-variant">
                  <tr className="border-b border-outline-variant/30">
                    <td className="p-4 font-bold text-primary">Contextual Awareness</td>
                    <td className="p-4">High (Repository Indexing)</td>
                    <td className="p-4">Extreme (Flow-based)</td>
                  </tr>
                  <tr className="border-b border-outline-variant/30">
                    <td className="p-4 font-bold text-primary">Inference Speed</td>
                    <td className="p-4">34ms / token</td>
                    <td className="p-4">29ms / token</td>
                  </tr>
                  <tr className="border-b border-outline-variant/30">
                    <td className="p-4 font-bold text-primary">UI / UX Density</td>
                    <td className="p-4">Moderate (VS Code Fork)</td>
                    <td className="p-4">High (Custom IDE Shell)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Inline Ad / CTA */}
            <div className="my-12 p-10 bg-primary text-white text-center">
              <h3 className="font-headline-md text-headline-md mb-4">
                Want to Build Better Workflows?
              </h3>
              <p className="mb-8 max-w-lg mx-auto opacity-80">
                Join 50,000+ engineers receiving our weekly teardowns of LLM
                implementation patterns and automation secrets.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <input
                  className="bg-white/10 border border-white/20 px-6 py-3 text-white placeholder:text-white/40 focus:ring-secondary focus:border-secondary min-w-[300px]"
                  placeholder="Enter your work email"
                  type="email"
                />
                <button className="bg-secondary text-on-secondary px-8 py-3 font-label-sm text-label-sm active:scale-95 transition-all">
                  Subscribe
                </button>
              </div>
            </div>

            <h2 id="implementation">Implementation Strategies</h2>
            <p>
              Successful deployment of Claude 3.5 requires a &quot;Shadow
              Instruction&quot; layer. This involves maintaining an invisible set
              of constraints that keep the model within the technical bounds of
              your specific codebase.
            </p>
            <p>
              In our tests, using the Bento-grid UI pattern for data
              visualization helped the model understand hierarchical
              relationships better when processing raw CSV data.
            </p>

            <h2 id="conclusion">Closing Thoughts</h2>
            <p>
              The velocity of Claude 3.5 Sonnet makes it the tool of choice for
              technical authorities who cannot afford the latency of GPT-4o but
              require the reasoning depth of Opus. As we look towards future
              iterations, the patterns established here will serve as the
              foundation for the next generation of autonomous development agents.
            </p>
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-outline-variant/30 flex flex-wrap gap-2">
            {[
              "Artificial Intelligence",
              "Engineering",
              "Claude",
              "Tutorial",
              "Automation",
            ].map((tag) => (
              <span
                key={tag}
                className="bg-surface-container-high px-4 py-1.5 font-label-sm text-label-sm transition-colors hover:bg-secondary hover:text-on-secondary cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>

          <RelatedArticles />
        </article>
      </div>
    </main>
  );
}
