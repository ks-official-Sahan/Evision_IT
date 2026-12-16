"use client";

import { useEffect } from "react";
import { siteConfig } from "@/lib/config";

const text = (value: unknown) => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value) }],
});

// WebMCP: offers the site's real actions to in-browser AI agents. Does
// nothing in browsers without navigator.modelContext.
export function WebMcp() {
  useEffect(() => {
    const mc = (
      navigator as Navigator & {
        modelContext?: { registerTool: (tool: object, opts: { signal: AbortSignal }) => void };
      }
    ).modelContext;
    if (!mc?.registerTool) return;
    const controller = new AbortController();
    const register = (tool: object) => {
      try {
        mc.registerTool(tool, { signal: controller.signal });
      } catch {
        // The API is experimental; a failed registration must not break the page.
      }
    };

    register({
      name: "list_services",
      description: "List the IT services Evision IT offers, with a short summary and page URL for each.",
      inputSchema: { type: "object", properties: {} },
      execute: async () => {
        // Loaded on demand so the service catalogue stays out of the page bundle.
        const { services } = await import("@/lib/data");
        return text(
          services.map((s) => ({
            title: s.title,
            summary: s.excerpt,
            url: `${siteConfig.url}/en/services/${s.slug}`,
          })),
        );
      },
    });

    register({
      name: "get_contact_details",
      description: "Get Evision IT's email, phone, WhatsApp, office address and contact page.",
      inputSchema: { type: "object", properties: {} },
      execute: async () =>
        text({
          email: siteConfig.contact.email,
          phone: siteConfig.contact.phoneDisplay,
          whatsapp: siteConfig.links.whatsapp,
          address: siteConfig.contact.address,
          contactPage: `${siteConfig.url}/en/contact`,
        }),
    });

    register({
      name: "create_whatsapp_enquiry_link",
      description:
        "Build a WhatsApp link that starts a project enquiry with Evision IT. Returns the link; the person must open it and send the message themselves.",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string", description: "The person's name" },
          message: { type: "string", description: "What they need, in a sentence or two" },
        },
        required: ["message"],
      },
      execute: async (input?: { name?: unknown; message?: unknown }) => {
        const message = String(input?.message ?? "").trim();
        if (!message) return text("message is required.");
        const name = String(input?.name ?? "").trim();
        const body = name ? `Hi, I'm ${name}. ${message}` : message;
        return text(`${siteConfig.links.whatsapp}?text=${encodeURIComponent(body)}`);
      },
    });

    return () => controller.abort();
  }, []);

  return null;
}
