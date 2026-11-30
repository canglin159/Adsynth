import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/case-studies/landscaping")({
  component: LandscapingCaseStudy,
});

function LandscapingCaseStudy() {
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
            <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-green-500/10 blur-[120px]" />
            <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-lime-500/10 blur-[120px]" />
          </div>
          <div className="relative mx-auto max-w-3xl">
            <Link to="/case-studies" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-500 transition-colors">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15m0 0l6.75 6.75M4.5 12l6.75-6.75" />
              </svg>
              Back to Case Studies
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-800 dark:bg-green-950 dark:text-green-300">
              Landscaping
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Rodriguez Landscaping Cut Ad Spend by 60% While Doubling Their Reach
            </h1>
            <div className="mt-6 flex items-center gap-4 text-sm text-gray-500">
              <span>By James Rodriguez</span>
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
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">2x</div>
                <div className="mt-1 text-sm text-gray-500">More Reach</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-500">-60%</div>
                <div className="mt-1 text-sm text-gray-500">Ad Spend Reduction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-500">3 formats</div>
                <div className="mt-1 text-sm text-gray-500">In One Subscription</div>
              </div>
            </div>

            <h2>The Challenge</h2>
            <p>
              James Rodriguez owns a thriving landscaping company in Miami, FL. His business is visual — 
              before/after photos of lawns, gardens, and patios are his best sales tool. But creating 
              professional ads for each platform was eating up hours of his week. He was juggling Canva 
              for static images, a freelancer for video, and struggling with Google Display formats.
            </p>

            <h2>The Solution</h2>
            <p>
              James signed up for AdSynth's Growth plan and immediately saw the value of having all 
              formats in one subscription. He submitted his best before/after photos, described his 
              target audience (homeowners in Miami-Dade County), and let the AI create everything: 
              Facebook carousel ads, Instagram story sequences, and Google Display responsive ads.
            </p>
            <p>
              The AI's marketing angle suggestions were particularly valuable — &ldquo;Transform Your 
              Backyard into a Paradise&rdquo; for spring, &ldquo;Hurricane-Proof Landscaping&rdquo; 
              for summer storm season, and &ldquo;Winter Color for Miami Yards&rdquo; when northern 
              states were blanketed in snow.
            </p>

            <div className="not-prose my-12 rounded-2xl bg-gradient-to-br from-green-500 to-lime-600 p-8 text-center text-white">
              <p className="text-lg font-semibold opacity-90">Before AdSynth</p>
              <p className="text-4xl font-bold">$2,500/month on ads + design</p>
              <p className="mt-6 text-lg font-semibold opacity-90">After AdSynth</p>
              <p className="text-4xl font-bold">$499/month all-inclusive</p>
              <div className="mx-auto mt-4 h-2 w-48 rounded-full bg-white/30">
                <div className="h-2 w-[20%] rounded-full bg-white" />
              </div>
            </div>

            <h2>The Results</h2>
            <ul>
              <li><strong>60% reduction in total ad+design spend</strong> — from $2,500 to $499/month</li>
              <li><strong>2x increase in ad reach</strong> across Facebook, Instagram, and Google</li>
              <li><strong>35% more quote requests</strong> from homeowners</li>
              <li><strong>Zero time spent on design</strong> — creatives arrive ready to launch</li>
              <li><strong>Consistent branding</strong> across all platforms for the first time</li>
            </ul>

            <h2>What James Says</h2>
            <blockquote>
              <p>
                &ldquo;The variety of formats — Facebook, Instagram, Google — all in one subscription 
                saves us so much time. Our before/after landscaping ads have never looked better. 
                What used to take me a full day of design work now happens automatically. I just review, 
                approve, and launch. Couldn't be happier with the results.&rdquo;
              </p>
              <footer>&mdash; James Rodriguez, Rodriguez Landscaping</footer>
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