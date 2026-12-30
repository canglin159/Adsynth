/**
 * AdSynth Email Service
 *
 * Handles auto-response emails for new leads.
 * Emails are queued in the database and can be sent by the team's agents
 * or by an external email service.
 *
 * This module is server-only — never import from client components.
 */

import type { Lead } from "~/db/schema";

// ---------------------------------------------------------------------------
// Email Queue
// ---------------------------------------------------------------------------

export interface PendingEmail {
  to: string;
  subject: string;
  body: string;
  source: Lead["source"];
  leadId: string;
  created_at: string;
}

/**
 * Queue an auto-response email for a new lead.
 * Emails are stored in the pending_emails table for later processing
 * by the team's email tools or a background worker.
 */
export async function queueAutoResponse(lead: Lead): Promise<void> {
  try {
    const subject = getSubjectForSource(lead.source);
    const body = getBodyForLead(lead);

    const { getDb } = await import("~/db");
    const db = await getDb();

    // Create pending_emails table if it doesn't exist (migration-safe)
    db.run(`
      CREATE TABLE IF NOT EXISTS pending_emails (
        id        TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
        to_email  TEXT NOT NULL,
        subject   TEXT NOT NULL,
        body      TEXT NOT NULL,
        lead_id   TEXT REFERENCES leads(id) ON DELETE SET NULL,
        source    TEXT NOT NULL DEFAULT 'website',
        sent      INTEGER NOT NULL DEFAULT 0,
        sent_at   TEXT DEFAULT NULL,
        error     TEXT DEFAULT '',
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);

    const stmt = db.prepare(`
      INSERT INTO pending_emails (to_email, subject, body, lead_id, source)
      VALUES ($to, $subject, $body, $lead_id, $source)
    `);

    stmt.run({
      $to: lead.email,
      $subject: subject,
      $body: body,
      $lead_id: lead.id,
      $source: lead.source,
    });
  } catch (err) {
    // Email queueing is best-effort — never throw
    console.warn("[email] Failed to queue auto-response:", err);
  }
}

// ---------------------------------------------------------------------------
// Email Content Builders
// ---------------------------------------------------------------------------

function getSubjectForSource(source: Lead["source"]): string {
  switch (source) {
    case "contact":
      return "Thanks for reaching out to AdSynth!";
    case "free_sample":
      return "Your Free Sample Creative is Ready!";
    case "free_audit":
      return "Your Free Ad Audit Results Are In!";
    case "lead_magnet":
      return "Your Free Guide to AI Advertising — Download Inside";
    default:
      return "Welcome to AdSynth!";
  }
}

function getBodyForLead(lead: Lead): string {
  const businessLine = lead.business_name
    ? ` for ${lead.business_name}`
    : "";

  switch (lead.source) {
    case "free_sample":
      return `Hi ${lead.name},

Thanks for trying AdSynth${businessLine}! Your free sample creative has been generated — you can view it on our website.

We've created a custom ad sample based on your business details. Check it out and see the quality for yourself.

Ready to get started? Pick a plan that works for you:
- Starter: $199/mo — 8 creatives/month
- Growth: $499/mo — 25 creatives/month
- Agency: $999/mo — Unlimited creatives

Visit https://adsynth.ctonew.app/pricing to see all plans.

Questions? Just reply to this email.

Best,
The AdSynth Team`;

    case "free_audit":
      return `Hi ${lead.name},

Thanks for requesting a free ad audit${businessLine}! Your audit results are ready on our platform.

Our AI has analyzed your business and generated a custom ad audit with actionable recommendations. Log in to view your full audit report.

Want to take the next step? Our subscription plans start at just $199/month.

Visit https://adsynth.ctonew.app/pricing to learn more.

Best,
The AdSynth Team`;

    case "lead_magnet":
      return `Hi ${lead.name},

Thanks for downloading our Free Guide to AI Advertising for Local Businesses${businessLine}!

Here's your download link:
https://adsynth.ctonew.app/guides/ai-advertising-for-local-businesses

In this guide, you'll learn:
- How AI-generated ads can save you 10+ hours per week
- The 3 key elements of a high-converting local business ad
- Why traditional agencies are being replaced by AI
- Real examples from HVAC, dental, landscaping, and more

Ready to see what AdSynth can do for your business? Try our free sample creative — no credit card required.

Visit https://adsynth.ctonew.app to get started.

Best,
The AdSynth Team`;

    case "contact":
      return `Hi ${lead.name},

Thanks for reaching out to AdSynth${businessLine}! We've received your message and our team will get back to you within 24 hours.

In the meantime, here's what you can do:
1. Get a free sample creative: https://adsynth.ctonew.app/#free-sample
2. View our pricing: https://adsynth.ctonew.app/pricing
3. Check out our case studies: https://adsynth.ctonew.app/case-studies

We're excited to help you elevate your advertising!

Best,
The AdSynth Team`;

    default:
      return `Hi ${lead.name},

Thanks for your interest in AdSynth${businessLine}! We're excited to help you create stunning, conversion-optimized ad creatives.

Here are some quick links to get started:
- Get a free sample: https://adsynth.ctonew.app/#free-sample
- View pricing: https://adsynth.ctonew.app/pricing
- Learn more: https://adsynth.ctonew.app

Have questions? Just reply to this email.

Best,
The AdSynth Team`;
  }
}

// ---------------------------------------------------------------------------
// Email Sending (Agent-facing)
// ---------------------------------------------------------------------------

/**
 * Get all pending (unsent) emails from the queue.
 * Called by the team's agents or a cron job to process the queue.
 */
export async function getPendingEmails(): Promise<PendingEmail[]> {
  const { getDb } = await import("~/db");
  const db = await getDb();

  return db
    .prepare("SELECT * FROM pending_emails WHERE sent = 0 ORDER BY created_at ASC")
    .all() as PendingEmail[];
}

/**
 * Mark an email as sent.
 */
export async function markEmailSent(id: string): Promise<void> {
  const { getDb } = await import("~/db");
  const db = await getDb();

  db.run(
    "UPDATE pending_emails SET sent = 1, sent_at = datetime('now') WHERE id = ?",
    [id]
  );
}

/**
 * Mark an email as failed (with error message).
 */
export async function markEmailFailed(id: string, error: string): Promise<void> {
  const { getDb } = await import("~/db");
  const db = await getDb();

  db.run(
    "UPDATE pending_emails SET error = ? WHERE id = ?",
    [error, id]
  );
}

/**
 * Get count of pending emails.
 */
export async function getPendingEmailCount(): Promise<number> {
  const { getDb } = await import("~/db");
  const db = await getDb();

  const result = db
    .prepare("SELECT COUNT(*) as c FROM pending_emails WHERE sent = 0")
    .get() as { c: number };

  return result.c;
}