/**
 * AdSynth Shared Page Components
 * Reusable design patterns for consistent page styling across the site.
 */
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

// ─── Page Shell ──────────────────────────────────────────────────────────────
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-500/5 blur-[120px]" />
        <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>
      {children}
    </div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
export function SiteNavbar({ rightCta }: { rightCta?: ReactNode }) {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/50 bg-white/80 backdrop-blur-xl dark:border-gray-800/50 dark:bg-gray-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-purple-500 text-sm text-white">A</span>
          <span className="hidden sm:inline">AdSynth</span>
        </Link>
        <div className="flex items-center gap-3">
          {rightCta ?? (
            <Link to="/#pricing" className="rounded-lg bg-gradient-to-r from-brand-500 to-purple-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:scale-[1.02]">
              Get Started
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

// ─── Breadcrumbs ─────────────────────────────────────────────────────────────
export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="mb-8 text-sm font-medium text-gray-500 dark:text-gray-400" aria-label="Breadcrumb">
      <ol className="inline-flex items-center gap-2">
        <li>
          <Link to="/" className="hover:text-brand-500 transition-colors">Home</Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <svg className="h-4 w-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
            {item.to ? (
              <Link to={item.to} className="hover:text-brand-500 transition-colors">{item.label}</Link>
            ) : (
              <span className="text-gray-400 dark:text-gray-500">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// ─── Section Badge ───────────────────────────────────────────────────────────
export function SectionBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
      {children}
    </span>
  );
}

// ─── Gradient Heading ────────────────────────────────────────────────────────
export function GradientHeading({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-brand-500 to-purple-500 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

// ─── Hero Header ─────────────────────────────────────────────────────────────
export function HeroHeader({
  badge,
  title,
  description,
  children,
}: {
  badge?: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative px-4 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-500/10 blur-[120px]" />
        <div className="absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>
      <div className="relative mx-auto max-w-4xl text-center">
        {badge && (
          <span className="inline-block rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-300">
            {badge}
          </span>
        )}
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

// ─── Section Wrapper ─────────────────────────────────────────────────────────
export function SectionWrapper({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative px-4 py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

// ─── Stats Row ───────────────────────────────────────────────────────────────
export function StatsRow({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
      {stats.map((stat, i) => (
        <div key={i} className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</div>
          <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}

// ─── CTA Button ──────────────────────────────────────────────────────────────
export function PrimaryCta({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-purple-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:scale-[1.02]"
    >
      {children}
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </Link>
  );
}

// ─── Glass Card ──────────────────────────────────────────────────────────────
export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`glass rounded-2xl p-6 transition-all hover:shadow-lg ${className}`}>
      {children}
    </div>
  );
}

// ─── Feature Icon ────────────────────────────────────────────────────────────
export function FeatureIcon({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
      {children}
    </div>
  );
}

// ─── Tag Badge ────────────────────────────────────────────────────────────────
export function TagBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-950 dark:text-brand-300 ${className}`}>
      {children}
    </span>
  );
}

// ─── Result Metric ────────────────────────────────────────────────────────────
export function ResultMetric({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3 dark:bg-green-950/50">
      <div>
        <div className="text-lg font-bold text-green-600 dark:text-green-400">{value}</div>
        <div className="text-xs text-green-600/70 dark:text-green-400/70">{label}</div>
      </div>
    </div>
  );
}