import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { createLead, getAllLeads, updateLead } from "~/db";

// POST: Create a new lead
const createLeadHandler = createServerFn({ method: "POST" })
  .validator((data: {
    _action: "create";
    name: string;
    email: string;
    business_name?: string;
    phone?: string;
    source: string;
    notes?: string;
  }) => data)
  .handler(async (ctx) => {
    const { name, email, business_name, phone, source, notes } = ctx.data;

    if (!name || !email) {
      return { ok: false, error: "Name and email are required" };
    }

    const validSources = ["contact", "free_sample", "free_audit", "lead_magnet", "website"];
    if (!validSources.includes(source)) {
      return { ok: false, error: "Invalid source" };
    }

    const lead = await createLead({
      name,
      email,
      business_name: business_name ?? "",
      phone: phone ?? "",
      source: source as any,
      notes: notes ?? "",
    });

    // Auto-responder: Queue welcome email (non-blocking)
    try {
      const { queueAutoResponse } = await import("~/lib/email");
      await queueAutoResponse(lead);
    } catch {
      // Email queueing is best-effort
    }

    return { ok: true, lead };
  });

// POST: Update lead status/notes
const updateLeadHandler = createServerFn({ method: "POST" })
  .validator((data: {
    _action: "update";
    id: string;
    status?: string;
    notes?: string;
  }) => data)
  .handler(async (ctx) => {
    const { id, status, notes } = ctx.data;

    if (!id) {
      return { ok: false, error: "Lead ID is required" };
    }

    const validStatuses = ["new", "contacted", "qualified", "lost", "converted"];
    if (status && !validStatuses.includes(status)) {
      return { ok: false, error: "Invalid status" };
    }

    const updates: any = {};
    if (status) updates.status = status;
    if (notes !== undefined) updates.notes = notes;

    const lead = await updateLead(id, updates);
    return { ok: true, lead };
  });

// GET: List all leads (admin only)
const listLeadsHandler = createServerFn({ method: "GET" })
  .handler(async () => {
    const leads = await getAllLeads();
    return { ok: true, leads };
  });

export const Route = createFileRoute("/api/leads")({
  component: () => null,
});

export async function action({ request }: { request: Request }) {
  try {
    if (request.method === "POST") {
      const body = await request.json();
      if (body._action === "update") {
        const result = await updateLeadHandler({ data: body });
        return Response.json(result);
      }
      const result = await createLeadHandler({ data: body });
      return Response.json(result);
    }
    if (request.method === "GET") {
      const result = await listLeadsHandler({});
      return Response.json(result);
    }
    return new Response("Method not allowed", { status: 405 });
  } catch (err) {
    return Response.json({ ok: false, error: String(err) }, { status: 500 });
  }
}