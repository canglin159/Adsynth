import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
});

function PricingPage() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* Simple Navbar */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/50 bg-white/80 backdrop-blur-xl dark:border-gray-800/50 dark:bg-gray-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-purple-500 text-sm text-white">A</span>
            <span className="hidden sm:inline">AdSynth</span>
          </Link>
          <Link to="/auth/login" className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800">Sign In</Link>
        </div>
      </nav>

      {/* Pricing Section */}
      <section className="relative px-4 pt-24 pb-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/5 blur-[150px]" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Simple, Transparent Pricing
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              No hidden fees, no long-term contracts. Cancel anytime.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {TIERS.map((tier, i) => (
              <div key={i} className={`relative rounded-3xl border bg-white p-8 shadow-sm transition-all hover:shadow-xl ${tier.highlighted ? "scale-[1.02] border-brand-500 shadow-lg shadow-brand-500/10 ring-1 ring-brand-500/20" : "border-gray-200 dark:border-gray-800 dark:bg-gray-900"}`}>
                {tier.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-500 to-purple-500 px-5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-brand-500/40">
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{tier.name}</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{tier.description}</p>
                </div>

                <div className="mb-4">
                  <span className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white">{tier.price}</span>
                  <span className="ml-1 text-gray-500 dark:text-gray-400">{tier.period}</span>
                </div>

                <div className={`mb-6 rounded-xl px-4 py-2 text-center text-sm font-medium ${tier.highlighted ? "bg-gradient-to-r from-brand-500/10 to-purple-500/10 text-brand-700 dark:from-brand-500/20 dark:to-purple-500/20 dark:text-brand-300" : "bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300"}`}>
                  {tier.creatives}
                </div>

                <ul className="mb-8 space-y-3">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to={tier.highlighted ? "/auth/register" : "/contact"}
                  className={`block w-full rounded-xl py-3 text-center text-sm font-semibold transition-all ${tier.highlighted ? "bg-gradient-to-r from-brand-500 to-purple-500 text-white shadow-lg shadow-brand-500/25 hover:shadow-xl hover:shadow-brand-500/30 hover:scale-[1.02]" : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"}`}
                >
                  {tier.cta === "Most Popular" ? "Get Started" : tier.cta}
                </Link>

                <p className="mt-3 text-center text-xs text-gray-400 dark:text-gray-500">
                  No contract &middot; Cancel anytime &middot; 30-day money-back guarantee
                </p>
              </div>
            ))}
          </div>

          {/* FAQ teaser */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Have questions?{" "}
              <Link to="/#faq" className="text-brand-500 font-medium hover:text-brand-600">Check our FAQ</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

const TIERS = [
  {
    name: "Starter",
    price: "$199",
    period: "/month",
    description: "Perfect for small businesses getting started with ads.",
    creatives: "8 creatives/month",
    features: [
      "Facebook & Instagram ads",
      "Google Display ads",
      "Video scripts",
      "Headlines & copy",
      "AI marketing angles",
      "Email support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$499",
    period: "/month",
    description: "For growing businesses ready to scale their advertising.",
    creatives: "25 creatives/month",
    features: [
      "Everything in Starter",
      "Seasonal promotions",
      "Priority support",
      "A/B variants included",
      "Dedicated account manager",
      "Custom brand voice setup",
    ],
    cta: "Most Popular",
    highlighted: true,
  },
  {
    name: "Agency",
    price: "$999",
    period: "/month",
    description: "Unlimited creatives for agencies and high-volume advertisers.",
    creatives: "Unlimited (fair use)",
    features: [
      "Everything in Growth",
      "Unlimited creatives",
      "White-label options",
      "API access",
      "Multi-brand support",
      "Same-day turnaround",
    ],
    cta: "Contact Us",
    highlighted: false,
  },
];