import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/case-studies/dental")({
  component: DentalCaseStudy,
});

function DentalCaseStudy() {
  return (
    <div className="relative overflow-hidden">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/50 bg-white/80 backdrop-blur-xl dark:border-gray-800/50 dark:bg-gray-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-purple-500 text-sm text-white">A</span>
            <span className="hidden sm:inline">AdSynth</span>
          </Link>
          <Link to="/" className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-brand-600">Get Started</Link>
        </div>
      </nav>

      <article className="pt-16">
        <section className="relative px-4 py-24 sm:py-32">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-[120px]" />
            <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
          </div>
          <div className="relative mx-auto max-w-3xl">
            <Link to="/case-studies" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-500 transition-colors">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75" />
              </svg>
              Back to Case Studies
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
              Dental
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Bright Smile Dental Boosted Appointment Bookings by 45% Using Seasonal Ad Creatives
            </h1>
            <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
              <span>By Sarah Chen, DDS</span>
              <span>&middot;</span>
              <span>4 min read</span>
              <span>&middot;</span>
              <span>June 2026</span>
            </div>
          </div>
        </section>

        <section className="px-4 pb-32">
          <div className="mx-auto max-w-3xl prose prose-gray dark:prose-invert">
            <div className="not-prose mb-12 grid gap-4 rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-gray-900 sm:grid-cols-3">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">45%</div>
                <div className="mt-1 text-sm text-gray-500">More Bookings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-500">27</div>
                <div className="mt-1 text-sm text-gray-500">Extra Patients/Month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-500">4.8★</div>
                <div className="mt-1 text-sm text-gray-500">New Patient Rating</div>
              </div>
            </div>

            <h2>The Challenge</h2>
            <p>
              Dr. Sarah Chen runs Bright Smile Dental in Portland, OR. Her practice was growing steadily 
              through word-of-mouth, but she wanted to accelerate growth with online advertising. The problem? 
              Dental ads need to feel professional and trustworthy — not salesy. Her previous attempts at 
              DIY ads fell flat, and agencies were quoting $3,000+/month.
            </p>

            <h2>The Solution</h2>
            <p>
              Sarah signed up for AdSynth's Growth plan and was immediately impressed by the seasonal 
              promotion suggestions. The AI analyzed her location and suggested timely campaigns: 
              &ldquo;Back-to-School Checkups&rdquo; in August, &ldquo;Whitening for the Holidays&rdquo; 
              in December, and &ldquo;Spring Cleaning for Your Smile&rdquo; in March.
            </p>
            <p>
              Each campaign came with beautiful before/after imagery mockups, professional copy that 
              emphasized trust and comfort (not just price), and multiple format variants for Facebook, 
              Instagram, and Google Display.
            </p>

            <div className="not-prose my-12 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 p-8 text-center text-white">
              <p className="text-lg font-semibold opacity-90">Before AdSynth</p>
              <p className="text-4xl font-bold">60 appointments/month</p>
              <p className="mt-6 text-lg font-semibold opacity-90">After AdSynth</p>
              <p className="text-4xl font-bold">87 appointments/month</p>
              <div className="mx-auto mt-4 h-2 w-48 rounded-full bg-white/30">
                <div className="h-2 w-full rounded-full bg-white" />
              </div>
            </div>

            <h2>The Results</h2>
            <ul>
              <li><strong>45% increase in appointment bookings</strong></li>
              <li><strong>27 new patients per month</strong> from ad campaigns</li>
              <li><strong>4.8★ average rating</strong> from new patients who found the practice through ads</li>
              <li><strong>Zero design time</strong> — creatives delivered automatically each month</li>
              <li><strong>$2,500/month savings</strong> vs. agency quotes</li>
            </ul>

            <h2>What Dr. Chen Says</h2>
            <blockquote>
              <p>
                &ldquo;I was skeptical at first, but the quality of the creatives blew me away. 
                The seasonal promotion suggestions alone have increased our appointment bookings by 40%. 
                Every local dentist needs this. Our patients tell us our ads look like they came from a 
                high-end agency — they're shocked when I tell them it's AI-powered.&rdquo;
              </p>
              <footer>&mdash; Sarah Chen, DDS, Bright Smile Dental</footer>
            </blockquote>

            <div className="not-prose mt-12 text-center">
              <Link to="/" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl">
                Start Your Success Story
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}