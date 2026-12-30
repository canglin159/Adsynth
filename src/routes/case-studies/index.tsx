import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/case-studies/")({
  component: CaseStudiesIndex,
});

const CASE_STUDIES = [
  {
    slug: "hvac",
    industry: "HVAC",
    title: "How Thompson HVAC Services Increased Leads by 40% with AI-Generated Ads",
    result: "40% more leads",
    metric: "from 25 to 35+ leads/month",
    color: "from-cyan-500 to-blue-600",
    icon: "❄️",
    summary: "A mid-sized HVAC company in Austin, TX replaced their $2,000/month agency with AdSynth and saw better results at a fraction of the cost.",
    quote: "AdSynth has completely changed how we advertise. The AI-generated creatives actually convert better than what our agency was producing.",
    author: "Mike Thompson",
    authorTitle: "Owner, Thompson HVAC Services",
  },
  {
    slug: "dental",
    industry: "Dental",
    title: "Bright Smile Dental Boosted Appointment Bookings by 45% Using Seasonal Ad Creatives",
    result: "45% more bookings",
    metric: "from 60 to 87 appointments/month",
    color: "from-teal-500 to-emerald-600",
    icon: "🦷",
    summary: "A growing dental practice in Portland, OR leveraged AdSynth's seasonal promotion suggestions to fill their appointment calendar.",
    quote: "The seasonal promotion suggestions alone have increased our appointment bookings by 40%. Every local dentist needs this.",
    author: "Sarah Chen, DDS",
    authorTitle: "Owner, Bright Smile Dental",
  },
  {
    slug: "landscaping",
    industry: "Landscaping",
    title: "Rodriguez Landscaping Cut Ad Spend by 60% While Doubling Their Reach",
    result: "2x the reach",
    metric: "60% lower ad spend",
    color: "from-green-500 to-lime-600",
    icon: "🌿",
    summary: "A Miami landscaping company streamlined their entire ad creative pipeline with one subscription, producing professional campaigns in minutes.",
    quote: "The variety of formats — Facebook, Instagram, Google — all in one subscription saves us so much time. Our before/after ads have never looked better.",
    author: "James Rodriguez",
    authorTitle: "Owner, Rodriguez Landscaping",
  },
];

function CaseStudiesIndex() {
  return (
    <div className="relative overflow-hidden">
      {/* Navbar placeholder - same as landing page */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/50 bg-white/80 backdrop-blur-xl dark:border-gray-800/50 dark:bg-gray-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-purple-500 text-sm text-white">A</span>
            <span className="hidden sm:inline">AdSynth</span>
          </Link>
          <Link to="/" className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-brand-600">
            Get Started
          </Link>
        </div>
      </nav>

      <div className="pt-16">
        {/* Header */}
        <section className="relative px-4 py-24 sm:py-32">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-500/10 blur-[120px]" />
            <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px]" />
          </div>
          <div className="relative mx-auto max-w-4xl text-center">
            <span className="inline-block rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
              Case Studies
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              Real Results from{" "}
              <span className="gradient-text">Real Businesses</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              See how local businesses across industries transformed their advertising with AdSynth's AI-powered creatives.
            </p>
          </div>
        </section>

        {/* Case Study Cards */}
        <section className="px-4 pb-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-3">
              {CASE_STUDIES.map((cs, i) => (
                <Link
                  key={i}
                  to={`/case-studies/${cs.slug}`}
                  className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-xl hover:shadow-brand-500/10 dark:border-gray-800 dark:bg-gray-900"
                >
                  {/* Color header */}
                  <div className={`flex h-48 items-center justify-center bg-gradient-to-br ${cs.color}`}>
                    <span className="text-6xl">{cs.icon}</span>
                  </div>
                  {/* Content */}
                  <div className="p-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                      {cs.industry}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-gray-900 dark:text-white group-hover:text-brand-500 transition-colors">
                      {cs.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      {cs.summary}
                    </p>
                    <div className="mt-4 flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3 dark:bg-green-950/50">
                      <span className="text-2xl font-bold text-green-600 dark:text-green-400">{cs.result}</span>
                      <span className="text-xs text-green-600/70 dark:text-green-400/70">{cs.metric}</span>
                    </div>
                    <p className="mt-3 text-sm italic text-gray-500 dark:text-gray-400">
                      &ldquo;{cs.quote.slice(0, 80)}...&rdquo;
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                      <span>{cs.author}</span>
                      <span>&middot;</span>
                      <span>Read full story</span>
                      <svg className="h-3 w-3 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}