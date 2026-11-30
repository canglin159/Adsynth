import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { createFreePreview, updateFreePreviewCreative, createLead } from "~/db";
import { generateCreative } from "~/lib/openai";

const requestFreeSample = createServerFn({ method: "POST" })
  .validator((data: { 
    email: string; 
    business_name: string; 
    industry: string;
    name?: string;
  }) => data)
  .handler(async (ctx) => {
    const { email, business_name, industry, name } = ctx.data;

    // Save to free_previews table
    const preview = await createFreePreview({ email, business_name, industry });

    // Generate a sample creative
    try {
      const generated = await generateCreative({
        businessType: industry,
        businessName: business_name,
        adPlatform: "facebook",
        adType: "image",
        description: `Sample ad for ${business_name} in the ${industry} industry. Create a compelling, conversion-optimized ad.`,
      });
      const creativeJson = JSON.stringify(generated);
      await updateFreePreviewCreative(preview.id, creativeJson);

      // Also create a unified lead record
      try {
        const lead = await createLead({
          name: name || business_name || "Free Sample User",
          email,
          business_name,
          source: "free_sample",
          notes: `Requested free sample creative for ${industry} industry.`,
        });

        // Queue auto-response email
        try {
          const { queueAutoResponse } = await import("~/lib/email");
          await queueAutoResponse(lead);
        } catch {
          // Best-effort email queueing
        }
      } catch {
        // Lead creation is secondary to free preview
      }

      return { ok: true, previewId: preview.id, creative: generated };
    } catch {
      return { ok: true, previewId: preview.id, creative: null };
    }
  });

export const Route = createFileRoute("/api/free-sample")({
  component: () => null,
});

// POST handler for the free sample API
export async function action({ request }: { request: Request }) {
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }
  try {
    const body = await request.json();
    const result = await requestFreeSample({ data: body });
    return Response.json(result);
  } catch (err) {
    return Response.json({ ok: false, error: String(err) }, { status: 500 });
  }
}