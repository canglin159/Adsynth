/**
 * LeadMagnetSection
 *
 * Email capture section offering a free guide download.
 * Submits to the unified leads API (/api/leads) with source="lead_magnet".
 */
import { useState } from "react";

export function LeadMagnetSection() {
  const [formData, setFormData] = useState({ name: "", email: "", business_type: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          _action: "create",
          name: formData.name,
          email: formData.email,
          business_name: formData.business_type,
          source: "lead_magnet",
          notes: "Downloaded free guide: AI Advertising for Local Businesses",
        }),
      });
      setSubmitted(true);
    } catch {
      // Best-effort
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="lead-magnet" className="relative px-4 py-24 sm:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-500/10 blur-[120px]" />
        <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-4xl">
        <div className="fade-in relative overflow-hidden rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-brand-50/50 shadow-2xl dark:border-gray-800 dark:from-gray-900 dark:to-brand-950/30">
          <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand-500/20 to-purple-500/20 blur-[80px]" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 -translate-x-1/2 translate-y-1/2 rounded-full bg-gradient-to-tr from-purple-500/20 to-brand-500/20 blur-[80px]" />
          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-5 lg:gap-12 lg:p-16">
            <div className="lg:col-span-3">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-300">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Free Resource
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Free Guide: <span className="gradient-text">AI Advertising</span>
                <br /><span className="text-gray-500 dark:text-gray-400">for Local Businesses</span>
              </h2>
              <p className="mt-4 max-w-lg text-lg text-gray-600 dark:text-gray-400">
                Learn how to cut your ad spend by 60% while doubling your leads. Covers Facebook, Instagram, and Google Ads.
              </p>
              <ul className="mt-6 space-y-3">
                {["10 proven ad templates that convert", "How to choose the right platform", "Budget optimization strategies", "Seasonal promotion calendar"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-gray-200 bg-white/80 p-6 shadow-lg backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/80">
                {submitted ? (
                  <div className="py-6 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                      <svg className="h-8 w-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Guide Sent! 🎉</h3>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Check your inbox — your free guide is on its way.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">Get Your Free Copy</h3>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">No spam, unsubscribe anytime.</p>
                    </div>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your name" className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500" />
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@example.com" className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500" />
                    <select name="business_type" value={formData.business_type} onChange={handleChange} required className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
                      <option value="">Select business type</option>
                      <option value="HVAC">HVAC</option><option value="Dental">Dental</option><option value="Landscaping">Landscaping</option>
                      <option value="Plumbing">Plumbing</option><option value="Roofing">Roofing</option><option value="Med Spa">Med Spa</option>
                      <option value="Real Estate">Real Estate</option><option value="Restaurant">Restaurant</option><option value="Auto Detailing">Auto Detailing</option>
                      <option value="Other">Other</option>
                    </select>
                    <button type="submit" disabled={submitting} className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:shadow-brand-500/30 disabled:opacity-60">
                      {submitting ? "Sending..." : "Send My Free Guide →"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}