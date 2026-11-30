import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { createFreePreview, updateFreePreviewCreative, createLead } from "~/db";
import { generateCreative, generateAdAudit } from "~/lib/openai";

const generateAudit = createServerFn({ method: "POST" })
  .validator((data: {
    email: string;
    business_name: string;
    industry: string;
    website?: string;
    target_audience?: string;
    ad_platform?: string;
    goals?: string;
    name?: string;
  }) => data)
  .handler(async (ctx) => {
    const { email, business_name, industry, website, target_audience, ad_platform, goals, name } = ctx.data;

    const preview = await createFreePreview({
      email,
      business_name,
      industry,
      target_audience: target_audience ?? "",
      ad_platform: ad_platform ?? "facebook",
    });

    // Create unified lead record
    try {
      const lead = await createLead({
        name: name || business_name || "Free Audit User",
        email,
        business_name,
        source: "free_audit",
        notes: `Requested free ad audit for ${industry} industry.${goals ? ` Goals: ${goals}` : ""}`,
      });

      try {
        const { queueAutoResponse } = await import("~/lib/email");
        await queueAutoResponse(lead);
      } catch {
        // Best-effort email queueing
      }
    } catch {
      // Lead creation is secondary to audit generation
    }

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
        description: `Sample ad for ${business_name} in the ${industry} industry.${target_audience ? ` Target: ${target_audience}.` : ""}${goals ? ` Goals: ${goals}.` : ""}`,
        tone: audit.tone ?? "professional",
      });

      const resultJson = JSON.stringify({ audit, sampleCreative: creative });
      await updateFreePreviewCreative(preview.id, resultJson);

      return { ok: true, previewId: preview.id, audit, sampleCreative: creative };
    } catch {
      return { ok: true, previewId: preview.id, audit: null, sampleCreative: null };
    }
  });

export const Route = createFileRoute("/api/free-audit")({
  component: () => null,
});

export async function action({ request }: { request: Request }) {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }
  try {
    const body = await request.json();
    const result = await generateAudit({ data: body });
    return Response.json(result);
  } catch (err) {
    return Response.json({ ok: false, error: String(err) }, { status: 500 });
  }
}