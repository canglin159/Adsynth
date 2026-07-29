import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/locations/orlando")({
  head: () => ({
    meta: [
      { title: "AdSynth | Landscaping Advertising in Orlando, FL | AI Ad Creatives" },
      { name: "description", content: "AI-generated landscaping ad creatives for Orlando businesses. Facebook and Instagram ads optimized for Florida's year-round outdoor market." },
      { name: "og:title", content: "Landscaping Advertising in Orlando, FL | AI Ad Creatives" },
      { name: "og:description", content: "Grow your Orlando landscaping business with AI-powered ad creatives that attract homeowners and commercial clients." },
      { name: "canonical", content: "https://adsynth.ctonew.app/locations/orlando" }
    ]
  }),
  component: OrlandoLocationPage,
});

function OrlandoLocationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Orlando Landscaping Ad Creative Service",
    "provider": { "@type": "Organization", "name": "AdSynth" },
    "areaServed": { "@type": "City", "name": "Orlando" }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <nav className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-purple-500 text-sm text-white font-bold">A</span>
            <span>AdSynth</span>
          </Link>
          <Link to="/#pricing" className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">Get Started</Link>
        </div>
      </nav>

      <main>
        <header className="py-24 px-4 bg-gradient-to-b from-green-50 to-white dark:from-green-950/20 dark:to-gray-950">
          <div className="max-w-4xl mx-auto text-center">
            <nav className="flex mb-8 text-sm font-medium text-gray-500 dark:text-gray-400" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center"><Link to="/" className="hover:text-brand-500 transition-colors">Home</Link></li>
                <li><div className="flex items-center"><svg className="w-4 h-4 text-gray-400 mx-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg><Link to="/locations" className="ml-1 hover:text-brand-500 transition-colors md:ml-2">Locations</Link></div></li>
                <li><div className="flex items-center"><svg className="w-4 h-4 text-gray-400 mx-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg><span className="ml-1 md:ml-2 text-gray-400 dark:text-gray-500">Orlando, FL</span></div></li>
              </ol>
            </nav>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 text-xs font-bold uppercase tracking-wider mb-8">
              🌴 Local Service: Orlando, FL
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
              Grow Your Orlando Landscaping Business with <span className="text-brand-500">AI-Powered Ads</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
              Orlando's year-round growing season means constant demand for landscaping services. AdSynth creates stunning, AI-generated ad creatives that help you book more residential and commercial landscaping jobs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/#pricing" className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-brand-500/20 transition-all">Grow Your Orlando Business</Link>
              <Link to="/industries/landscaping" className="w-full sm:w-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-8 py-4 rounded-xl font-bold text-lg transition-all">See Landscaping Solutions</Link>
            </div>
          </div>
        </header>

        <section className="py-24 px-4 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="bg-gray-100 dark:bg-gray-800 aspect-video rounded-3xl flex items-center justify-center text-6xl shadow-inner">🌴</div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Orlando Landscapers Choose AdSynth</h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                From Winter Park to Lake Nona, Orlando's neighborhoods demand pristine landscaping year-round. Your business needs ad creatives that showcase lush designs, hardscape transformations, and lawn maintenance packages. AdSynth generates high-converting visuals and copy tailored to Florida's unique landscaping market.
              </p>
              <ul className="space-y-4">
                {["Year-Round Seasonal Campaigns", "Before & After Transformation Ads", "Commercial & HOA Property Targeting", "24-Hour Creative Turnaround"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-24 px-4 bg-gray-50 dark:bg-gray-900/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Orlando Market Insights</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 leading-relaxed">
              Orlando's landscaping industry generates over $500M annually, driven by tourism properties, HOAs, and residential growth. The key to winning in this market is visual advertising that demonstrates quality. AdSynth helps Orlando landscapers create ads that stop the scroll and generate qualified leads for both residential and commercial projects.
            </p>
            <Link to="/#pricing" className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-brand-500/20 transition-all inline-block">
              Start Your Orlando Campaign
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-20 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} AdSynth. All rights reserved.</p>
      </footer>
    </div>
  );
}
