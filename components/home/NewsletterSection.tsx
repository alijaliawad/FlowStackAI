/**
 * "The Stack" newsletter CTA section.
 *
 * Source of truth: stitch-screens/desktop-homepage-master_7cf7dfcb.html
 * ("Newsletter CTA: The Stack"). Markup, classes and copy preserved verbatim.
 *
 * The email field and "Execute Subscription" button are presentational only —
 * no submit handler or list logic is wired in (kept static, per scope).
 */
export default function NewsletterSection() {
  return (
    <section className="py-24 px-margin-desktop bg-primary text-on-primary">
      <div className="max-w-container-max mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="max-w-xl">
          <span className="text-secondary font-bold font-label-sm text-label-sm uppercase tracking-[0.2em] block mb-4">
            Newsletter
          </span>
          <h2 className="font-headline-xl text-headline-xl mb-6 tracking-tight">
            The <span className="italic underline decoration-secondary">Stack</span>
          </h2>
          <p className="text-on-primary/70 text-body-lg font-body-lg">
            Every Tuesday, we deliver three high-velocity automation scripts, a
            deep-dive architecture breakdown, and the week&apos;s most important
            technical AI news directly to your terminal. No fluff, just code.
          </p>
        </div>
        <div className="w-full lg:w-auto min-w-[400px]">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <input
                className="w-full bg-on-primary/10 border-on-primary/20 text-on-primary placeholder:text-on-primary/30 p-4 focus:ring-secondary focus:border-secondary transition-all"
                placeholder="dev@flowstack.ai"
                type="email"
              />
            </div>
            <button className="bg-secondary hover:bg-secondary/90 text-white font-bold font-label-sm text-label-sm py-4 uppercase tracking-[0.2em] transition-all active:scale-[0.98]">
              Execute Subscription
            </button>
          </div>
          <p className="text-on-primary/40 text-[10px] uppercase tracking-widest mt-4">
            By subscribing, you agree to our technical privacy protocols and
            terms of stack.
          </p>
        </div>
      </div>
    </section>
  );
}
