/**
 * /pricing — placeholder pricing route.
 *
 * No pricing page exists in the Stitch exports, so this is a simple static
 * placeholder built only from existing design tokens and the shared SiteShell.
 * Plan/CTA buttons are presentational; no billing logic.
 */

import type { Metadata } from "next";
import SiteShell from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Pricing | FlowStack AI",
  description: "Simple, transparent pricing for FlowStack AI.",
  alternates: { canonical: "/pricing" },
};

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "/mo",
    blurb: "For individuals exploring the stack.",
    features: ["Weekly newsletter", "Public tutorials", "Tool directory access"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro",
    price: "$20",
    period: "/mo",
    blurb: "For engineers building in production.",
    features: ["Everything in Free", "Premium blueprints", "Full comparison benchmarks", "Priority support"],
    cta: "Choose Pro",
    featured: true,
  },
  {
    name: "Team",
    price: "Custom",
    period: "",
    blurb: "For organizations standardizing on AI workflows.",
    features: ["Everything in Pro", "Seat management", "Private workflows", "Dedicated onboarding"],
    cta: "Contact Sales",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <SiteShell>
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-20">
        <header className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
            Pricing
          </span>
          <h1 className="font-headline-xl text-headline-xl text-primary mt-4 mb-6">
            Simple, transparent pricing
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Start free and upgrade as your stack grows. No hidden fees, cancel anytime.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.featured
                  ? "border-2 border-secondary p-8 rounded-xl bg-surface-container-lowest flex flex-col"
                  : "border border-outline-variant p-8 rounded-xl bg-surface-container-lowest flex flex-col"
              }
            >
              <h2 className="font-headline-md text-headline-md text-primary mb-2">{plan.name}</h2>
              <p className="mb-6">
                <span className="font-headline-lg text-headline-lg text-secondary">{plan.price}</span>
                <span className="text-body-md font-normal text-on-surface-variant">{plan.period}</span>
              </p>
              <p className="text-on-surface-variant font-body-md mb-8">{plan.blurb}</p>
              <ul className="space-y-3 font-body-md text-on-surface-variant mb-8 flex-grow">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary text-[18px]">done</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={
                  plan.featured
                    ? "w-full py-3 rounded bg-secondary text-on-secondary font-bold hover:opacity-90 transition-all"
                    : "w-full py-3 rounded border border-primary text-primary font-bold hover:bg-primary hover:text-on-primary transition-all"
                }
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
