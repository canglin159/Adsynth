import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { createFreePreview, updateFreePreviewCreative, getFreePreviewById } from "~/db";
import { generateCreative, generateAdAudit } from "~/lib/openai";
import { useState, useCallback, type FormEvent } from "react";
import { PageShell, SiteNavbar } from "~/components/shared";

// ─── Server: Generate Audit ──────────────────────────────────────────────────
const generateAudit = createServerFn({ method: "POST" })
  .validator((data: {
    email: string;
    business_name: string;
    industry: string;
    website?: string;
    target_audience?: string;
    ad_platform?: string;
    goals?: string;
  }) => data)
  .handler(async (ctx) => {
    const { email, business_name, industry, website, target_audience, ad_platform, goals } = ctx.data;

    // Save to free_previews table
    const preview = await createFreePreview({
      email,
      business_name,
      industry,
      target_audience: target_audience ?? "",
      ad_platform: ad_platform ?? "facebook",
    });

    // Generate audit + sample creative
    try {
      const audit = await generateAdAudit({
        businessName: business_name,
        industry,
        website: website ?? "",
        targetAudience: target_audience ?? "",
        goals: goals ?? "",
      });

      const creative = await generateCreative({
        businessType: industry,
        businessName: business_name,
        adPlatform: (ad_platform as "facebook" | "instagram" | "google") ?? "facebook",
        adType: "image",
        description: `Sample Facebook ad for ${business_name} in the ${industry} industry.${target_audience ? ` Target audience: ${target_audience}.` : ""}${goals ? ` Goals: ${goals}.` : ""}`,
        tone: audit.tone ?? "professional",
      });

      const resultJson = JSON.stringify({ audit, sampleCreative: creative });
      await updateFreePreviewCreative(preview.id, resultJson);

      return { ok: true, previewId: preview.id, audit, sampleCreative: creative };
    } catch (err) {
      return { ok: true, previewId: preview.id, audit: null, sampleCreative: null };
    }
  });

// ─── Server: Get Audit Results ──────────────────────────────────────────────
const getAuditResults = createServerFn({ method: "GET" })
  .validator((data: { previewId: string }) => data)
  .handler(async (ctx) => {
    const preview = await getFreePreviewById(ctx.data.previewId);
    if (!preview) return { ok: false, error: "Not found" };
    if (!preview.generated_creative) return { ok: false, error: "Not ready" };
    try {
      const parsed = JSON.parse(preview.generated_creative);
      return { ok: true, preview, audit: parsed.audit, sampleCreative: parsed.sampleCreative };
    } catch {
      return { ok: false, error: "Invalid data" };
    }
  });

export const Route = createFileRoute("/free-audit")({
  component: FreeAuditPage,
});

// ─── Industry list ──────────────────────────────────────────────────────────
const INDUSTRIES = [
  "HVAC", "Roofing", "Plumbing", "Landscaping", "Dental",
  "Med Spa", "Restaurant", "Auto Detailing", "Real Estate",
  "Cleaning", "Electrical", "Pest Control", "Fitness", "Other",
];

function FreeAuditPage() {
  const [step, setStep] = useState<"form" | "loading" | "results" | "error">("form");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [audit, setAudit] = useState<any>(null);
  const [sampleCreative, setSampleCreative] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const [form, setForm] = useState({
    email: "",
    business_name: "",
    industry: "",
    website: "",
    target_audience: "",
    goals: "",
    ad_platform: "facebook" as string,
  });

  const updateField = useCallback((field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.business_name || !form.industry) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    setStep("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/free-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.ok) {
        setPreviewId(data.previewId);
        setAudit(data.audit);
        setSampleCreative(data.sampleCreative);
        setStep("results");
      } else {
        setErrorMsg(data.error ?? "Something went wrong.");
        setStep("form");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStep("form");
    }
  }, [form]);

  const valid = form.email && form.business_name && form.industry;

  return (
    <PageShell>
      <SiteNavbar rightCta={
        <Link to="/auth/register" className="rounded-lg bg-gradient-to-r from-brand-500 to-purple-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:scale-[1.02]">
          Sign Up Free
        </Link>
      } />

      <main className="relative pt-24 pb-32">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-brand-500/5 blur-[150px]" />
          <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-purple-500/5 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {step === "form" && <AuditFormPage form={form} updateField={updateField} handleSubmit={handleSubmit} errorMsg={errorMsg} valid={valid} />}
          {step === "loading" && <LoadingState />}
          {step === "results" && <AuditResults audit={audit} sampleCreative={sampleCreative} previewId={previewId!} email={form.email} />}
          {step === "error" && <ErrorState message={errorMsg} onRetry={() => setStep("form")} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-gray-200/50 bg-white/50 py-12 dark:border-gray-800/50 dark:bg-gray-950/50">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} AdSynth. All rights reserved.</p>
        </div>
      </footer>
    </PageShell>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// FORM PAGE
// ═════════════════════════════════════════════════════════════════════════════
function AuditFormPage({
  form, updateField, handleSubmit, errorMsg, valid
}: {
  form: any; updateField: (f: string, v: string) => void; handleSubmit: (e: FormEvent) => void;
  errorMsg: string; valid: boolean;
}) {
  return (
    <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
      {/* Left: Copy */}
      <div className="flex flex-col justify-center">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
          🔥 Free — No credit card required
        </div>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Get Your <span className="bg-gradient-to-r from-brand-500 to-purple-500 bg-clip-text text-transparent">Free AI Ad Audit</span>
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
          See exactly how your local business can improve its ad performance. Our AI analyzes your business and generates a custom audit with actionable recommendations — plus a free sample creative.
        </p>

        {/* Trust badges */}
        <div className="mt-8 space-y-3">
          {[
            { icon: "🎯", text: "Personalized ad strategy recommendations" },
            { icon: "✨", text: "AI-generated sample creative included" },
            { icon: "⚡", text: "Takes just 2 minutes — results in seconds" },
            { icon: "🔒", text: "Your data is safe and never shared" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm dark:bg-brand-900/50">{item.icon}</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">{item.text}</span>
            </div>
          ))}
        </div>

        {/* Social proof */}
        <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-gray-200 pt-8 dark:border-gray-800">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-brand-400 to-purple-400 text-xs font-bold text-white dark:border-gray-900">
                {["MT", "JB", "KL", "DR"][i - 1]}
              </div>
            ))}
          </div>
          <div>
            <div className="flex items-center gap-1 text-yellow-400">
              {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Trusted by 500+ local businesses</p>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div>
        <div className="rounded-2xl border border-gray-200/60 bg-white p-8 shadow-xl shadow-gray-200/50 dark:border-gray-800/60 dark:bg-gray-900 dark:shadow-black/20">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Start Your Free Audit</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Fill in your details and we'll generate your custom audit instantly.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Business Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Business Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text" value={form.business_name} required
                onChange={(e) => updateField("business_name", e.target.value)}
                placeholder="e.g. Austin HVAC Pros"
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email" value={form.email} required
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="you@business.com"
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Industry */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Industry <span className="text-red-500">*</span>
              </label>
              <select
                value={form.industry} required
                onChange={(e) => updateField("industry", e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              >
                <option value="">Select your industry</option>
                {INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind.toLowerCase()}>{ind}</option>
                ))}
              </select>
            </div>

            {/* Website */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Website (optional)</label>
              <input
                type="url" value={form.website}
                onChange={(e) => updateField("website", e.target.value)}
                placeholder="https://yourbusiness.com"
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Target Audience (optional)</label>
              <input
                type="text" value={form.target_audience}
                onChange={(e) => updateField("target_audience", e.target.value)}
                placeholder="e.g. Homeowners aged 30-65 in Austin, TX"
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Ad Platform */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Primary Ad Platform</label>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {["facebook", "instagram", "google"].map((p) => (
                  <button
                    key={p} type="button"
                    onClick={() => updateField("ad_platform", p)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium capitalize transition-all ${
                      form.ad_platform === p
                        ? "border-brand-500 bg-brand-50 text-brand-700 dark:border-brand-400 dark:bg-brand-950 dark:text-brand-300"
                        : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
                    }`}
                  >
                    {p === "google" ? "Google" : p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Goals */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Advertising Goals (optional)</label>
              <textarea
                value={form.goals} rows={2}
                onChange={(e) => updateField("goals", e.target.value)}
                placeholder="e.g. Get more website leads, increase phone calls, promote seasonal offer"
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {errorMsg && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">{errorMsg}</div>
            )}

            <button
              type="submit" disabled={!valid}
              className={`w-full rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all ${
                valid ? "hover:shadow-xl hover:scale-[1.02] hover:from-brand-600 hover:to-purple-600" : "cursor-not-allowed opacity-50"
              }`}
            >
              Generate My Free Audit →
            </button>

            <p className="text-center text-xs text-gray-400">No credit card required. Results delivered instantly.</p>
          </form>
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// LOADING STATE
// ═════════════════════════════════════════════════════════════════════════════
function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <div className="relative">
        <div className="h-20 w-20 animate-spin rounded-full border-4 border-gray-200 border-t-brand-500 dark:border-gray-700" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl">✨</span>
        </div>
      </div>
      <h2 className="mt-8 text-2xl font-bold text-gray-900 dark:text-white">Analyzing Your Business...</h2>
      <div className="mt-6 space-y-2 text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">✓ Evaluating your industry and target market</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">✓ Crafting personalized ad recommendations</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">✓ Generating your sample creative</p>
      </div>
      <p className="mt-6 text-sm text-gray-400 dark:text-gray-500">This should only take a few seconds...</p>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// RESULTS PAGE
// ═════════════════════════════════════════════════════════════════════════════
function AuditResults({ audit, sampleCreative, previewId, email }: { audit: any; sampleCreative: any; previewId: string; email: string }) {
  return (
    <div className="mx-auto max-w-4xl">
      {/* Success banner */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-brand-500/10 to-purple-500/10 border border-brand-200/50 p-6 text-center dark:from-brand-500/5 dark:to-purple-500/5 dark:border-brand-800/50">
        <div className="text-4xl mb-3">🎉</div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Free Ad Audit is Ready!</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">We've analyzed your business and prepared a custom audit. Check your email at <strong className="text-brand-600 dark:text-brand-400">{email}</strong> for a full copy.</p>
      </div>

      <div className="grid gap-8">
        {/* Audit Summary */}
        {audit && (
          <div className="rounded-2xl border border-gray-200/60 bg-white p-8 shadow-lg dark:border-gray-800/60 dark:bg-gray-900">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-lg dark:bg-brand-900/50">📊</span>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Ad Audit Summary</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">AI-powered analysis for your business</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <AuditScoreCard audit={audit} />
            </div>

            {audit.recommendations && audit.recommendations.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">📋 Recommendations</h3>
                <ul className="space-y-2">
                  {audit.recommendations.map((rec: string, i: number) => (
                    <li key={i} className="flex items-start gap-3 rounded-lg bg-brand-50/50 p-3 text-sm text-gray-700 dark:bg-brand-950/30 dark:text-gray-300">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white">{i + 1}</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {audit.marketInsights && (
              <div className="mt-6">
                <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">🎯 Market Insights</h3>
                <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{audit.marketInsights}</p>
              </div>
            )}
          </div>
        )}

        {/* Sample Creative */}
        {sampleCreative && (
          <div className="rounded-2xl border border-gray-200/60 bg-white p-8 shadow-lg dark:border-gray-800/60 dark:bg-gray-900">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-lg dark:bg-purple-900/50">✨</span>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sample Creative</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">AI-generated ad tailored to your business</p>
              </div>
            </div>

            {/* Creative card */}
            <div className="mt-6 overflow-hidden rounded-xl border border-gray-200/60 bg-gradient-to-br from-brand-50/50 to-purple-50/50 dark:border-gray-800/60 dark:from-brand-950/30 dark:to-purple-950/30">
              {/* Preview ad card */}
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/50 dark:text-brand-300">
                    {sampleCreative.adPlatform ?? "Facebook"} Ad Preview
                  </span>
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/50 dark:text-green-300">AI Generated</span>
                </div>

                {sampleCreative.headline && (
                  <div className="mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">Headline</span>
                    <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">{sampleCreative.headline}</p>
                  </div>
                )}

                {sampleCreative.adCopy && (
                  <div className="mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">Ad Copy</span>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{sampleCreative.adCopy}</p>
                  </div>
                )}

                {sampleCreative.visualDescription && (
                  <div className="mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">Visual Direction</span>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{sampleCreative.visualDescription}</p>
                  </div>
                )}

                {sampleCreative.cta && (
                  <div className="mt-4">
                    <span className="inline-block rounded-lg bg-gradient-to-r from-brand-500 to-purple-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg">
                      {sampleCreative.cta}
                    </span>
                  </div>
                )}

                {sampleCreative.marketingAngle && (
                  <div className="mt-4 border-t border-gray-200/60 pt-4 dark:border-gray-800/60">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">Marketing Angle</span>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{sampleCreative.marketingAngle}</p>
                  </div>
                )}

                {sampleCreative.suggestions && sampleCreative.suggestions.length > 0 && (
                  <div className="mt-4 border-t border-gray-200/60 pt-4 dark:border-gray-800/60">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">Additional Suggestions</span>
                    <ul className="mt-2 space-y-1">
                      {sampleCreative.suggestions.map((s: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="mt-0.5 text-brand-500">•</span> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* CTA to subscribe */}
        <div className="rounded-2xl bg-gradient-to-r from-brand-500 to-purple-600 p-8 text-center text-white shadow-xl">
          <h2 className="text-2xl font-bold">Ready to Scale Your Ads?</h2>
          <p className="mt-3 text-brand-100">Get premium AI-generated creatives delivered every month. Starting at just $199/mo.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link to="/pricing" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-600 shadow-lg transition-all hover:shadow-xl hover:scale-[1.02]">
              See Plans & Pricing →
            </Link>
            <Link to="/auth/register" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10">
              Create Free Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Audit Score Card ──────────────────────────────────────────────────────────
function AuditScoreCard({ audit }: { audit: any }) {
  if (!audit) return null;
  const score = audit.score ?? audit.overallScore ?? 75;
  const scoreColor = score >= 80 ? "text-green-500" : score >= 60 ? "text-yellow-500" : "text-red-500";
  const scoreBg = score >= 80 ? "bg-green-100 dark:bg-green-900/30" : score >= 60 ? "bg-yellow-100 dark:bg-yellow-900/30" : "bg-red-100 dark:bg-red-900/30";

  return (
    <div className="flex flex-wrap gap-4">
      <div className={`flex items-center gap-3 rounded-xl ${scoreBg} px-5 py-3`}>
        <span className={`text-3xl font-black ${scoreColor}`}>{score}</span>
        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">Ad Readiness Score</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {score >= 80 ? "Great shape!" : score >= 60 ? "Room to improve" : "Needs work"}
          </p>
        </div>
      </div>

      {audit.industryBenchmark && (
        <div className="rounded-xl bg-gray-50 px-5 py-3 dark:bg-gray-800/50">
          <span className="text-2xl font-black text-gray-700 dark:text-gray-300">{audit.industryBenchmark}</span>
          <p className="text-xs text-gray-500 dark:text-gray-400">Industry Avg.</p>
        </div>
      )}

      {audit.estimatedImpact && (
        <div className="rounded-xl bg-gray-50 px-5 py-3 dark:bg-gray-800/50">
          <span className="text-2xl font-black text-brand-600 dark:text-brand-400">{audit.estimatedImpact}</span>
          <p className="text-xs text-gray-500 dark:text-gray-400">Est. Impact</p>
        </div>
      )}
    </div>
  );
}

// ─── Error State ───────────────────────────────────────────────────────────────
function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="text-5xl mb-4">😕</div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Something Went Wrong</h2>
      <p className="mt-3 text-gray-600 dark:text-gray-400">{message}</p>
      <button onClick={onRetry} className="mt-6 rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-[1.02]">
        Try Again
      </button>
    </div>
  );
}
