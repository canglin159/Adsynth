import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/case-studies/hvac")({
  component: HvacCaseStudy,
});

function HvacCaseStudy() {
  return (
    <div className="relative overflow-hidden">
      {/* Navbar */}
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
        {/* Hero */}
        <section className="relative px-4 py-24 sm:py-32">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px]" />
            <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[120px]" />
          </div>
          <div className="relative mx-auto max-w-3xl">
            <Link to="/case-studies" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-500 transition-colors">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75" />
              </svg>
              Back to Case Studies
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
              HVAC
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              How Thompson HVAC Services Increased Leads by 40% with AI-Generated Ads
            </h1>
            <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
              <span>By Mike Thompson</span>
              <span>&middot;</span>
              <span>5 min read</span>
              <span>&middot;</span>
              <span>June 2026</span>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="px-4 pb-32">
          <div className="mx-auto max-w-3xl prose prose-gray dark:prose-invert">
            {/* At a Glance */}
            <div className="not-prose mb-12 grid gap-4 rounded-2xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-gray-900 sm:grid-cols-3">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">40%</div>
                <div className="mt-1 text-sm text-gray-500">More Leads</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-500">$1,500</div>
                <div className="mt-1 text-sm text-gray-500">Saved per Month</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-500">3.2x</div>
                <div className="mt-1 text-sm text-gray-500">ROI Improvement</div>
              </div>
            </div>

            <h2>The Challenge</h2>
            <p>
              Mike Thompson runs a mid-sized HVAC company in Austin, TX. Like many local service businesses, 
              he was spending $2,000/month on a digital agency to produce his Facebook and Google ad creatives. 
              The agency took 1-2 weeks to deliver each batch, and the results were inconsistent. Some months 
              were great, others were a waste of money.
            </p>
            <p>
              &ldquo;I felt stuck,&rdquo; Mike says. &ldquo;I knew I needed ads to grow, but the agency was 
              expensive and slow. I tried doing it myself with Canva templates, but the quality just wasn't 
              there. I needed something in between.&rdquo;
            </p>

            <h2>The Solution</h2>
            <p>
              Mike discovered AdSynth and signed up for the Growth plan. Within 24 hours, he had his first 
              batch of 8 professional ad creatives — Facebook ads, Instagram stories, and Google Display ads —
              all tailored to his HVAC business with seasonal promotions for the summer cooling season.
            </p>
            <p>
              The AI suggested marketing angles Mike had never considered: &ldquo;Beat the Heat&rdquo; 
              summer specials, &ldquo;Same-Day Service Guarantee&rdquo; trust builders, and 
              &ldquo;$50 Off Any Repair&rdquo; limited-time offers. Each creative came with A/B test 
              variants so Mike could see what resonated with his audience.
            </p>

            <div className="not-prose my-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 p-8 text-center text-white">
              <p className="text-lg font-semibold opacity-90">Before AdSynth</p>
              <p className="text-4xl font-bold">25 leads/month</p>
              <p className="mt-6 text-lg font-semibold opacity-90">After AdSynth</p>
              <p className="text-4xl font-bold">35+ leads/month</p>
              <div className="mx-auto mt-4 h-2 w-48 rounded-full bg-white/30">
                <div className="h-2 w-[75%] rounded-full bg-white" />
              </div>
            </div>

            <h2>The Results</h2>
            <p>
              After three months with AdSynth, Mike's results speak for themselves:
            </p>
            <ul>
              <li><strong>40% increase in qualified leads</strong> — from 25 to 35+ per month</li>
              <li><strong>$1,500/month savings</strong> compared to his previous agency ($499 vs $2,000)</li>
              <li><strong>3.2x improvement in ROAS</strong> (return on ad spend)</li>
              <li><strong>24-hour turnaround</strong> instead of waiting 1-2 weeks</li>
              <li><strong>Unlimited revisions</strong> meant every creative was perfect before launch</li>
            </ul>

            <h2>What Mike Says</h2>
            <blockquote>
              <p>
                &ldquo;AdSynth has completely changed how we advertise. We went from spending $2,000/month 
                on an agency to getting better results for a fraction of the cost. The AI-generated creatives 
                actually convert better than what our agency was producing. I'm saving money AND getting 
                better ads. That never happens.&rdquo;
              </p>
              <footer>&mdash; Mike Thompson, Thompson HVAC Services</footer>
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