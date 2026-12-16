// What this site offers AI agents: llms.txt, the markdown version of the home
// page, and the one agent skill it publishes. Every agent-facing route reads
// from here, so llms.txt, markdown and the skill cannot drift apart.
import { siteConfig } from "@/lib/config";

const U = siteConfig.url;
const { contact } = siteConfig;

export const LLMS_TXT = `# Evision IT

> A Sri Lankan IT company, founded in 2020, that builds websites, mobile apps and online stores, and sets up and looks after cloud, networks and security for small and mid-size businesses.

Evision IT (legal name: ${siteConfig.legalName}) is a registered IT services company in Nugegoda, Sri Lanka. It works with clients in Sri Lanka and serves clients abroad remotely. Site available in English (en), Sinhala (si), Tamil (ta) and Arabic (ar); English pages below are the canonical set.

## Services

- [Web Development](${U}/en/services/web-development): Custom websites and web applications built with modern frameworks. Fast, accessible, and optimized for conversions.
- [Mobile App Development](${U}/en/services/mobile-apps): Native and cross-platform mobile applications for iOS and Android.
- [E-commerce Solutions](${U}/en/services/e-commerce): Complete online store solutions with payment processing, inventory management, and optimized checkout flows.
- [Digital Marketing & SEO](${U}/en/services/digital-marketing): Data-driven marketing strategies including SEO, paid advertising, and content marketing.
- [UI/UX Design](${U}/en/services/ui-ux-design): User-centered design that balances aesthetics with usability.
- [Cloud Solutions](${U}/en/services/cloud-solutions): Scalable cloud infrastructure on AWS, Google Cloud, or Azure. Migration, optimization, and managed services.
- [Network Infrastructure](${U}/en/services/network-infrastructure): Enterprise networking design, implementation, and ongoing management.
- [Cybersecurity](${U}/en/services/cybersecurity): Security assessments, implementation, and ongoing monitoring.
- [Managed IT Services](${U}/en/services/managed-it): Proactive IT management and support.
- [All services](${U}/en/services): The nine services, grouped into build, run and protect.

## Company

- [Company](${U}/en/company): About Evision IT.
- [How we work](${U}/en/how-we-work): The process from first call to launch and support, engagement types and what every project includes.
- [Blog](${U}/en/blog): Practical guides for small businesses, written by the Evision IT team.
- [Privacy Policy](${U}/en/privacy)
- [Terms of Service](${U}/en/terms)

## Contact

- [Contact page](${U}/en/contact)
- Email: ${contact.email}
- Phone: ${contact.phoneDisplay}
- WhatsApp: ${siteConfig.links.whatsapp}
- Address: ${contact.address}

## Developer

- [Sahan Sachintha, Full-Stack Software Engineer](${U}/en/developer): Software engineer who built the Evision IT site. Web and mobile products with Next.js, React Native (Expo) and TypeScript.
`;

/** Markdown for a page path, or null when the page has no markdown version (it is then served as HTML). */
export function markdownFor(path: string): string | null {
  return path === "/" || path === "/en" ? LLMS_TXT : null;
}

export function markdownResponse(body: string): Response {
  return new Response(body, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      // shortcut: about 4 characters per token, not a real tokenizer; fine as a size hint.
      "x-markdown-tokens": String(Math.ceil(body.length / 4)),
    },
  });
}

export const SKILL_NAME = "evision-it-enquiry";
export const SKILL_DESCRIPTION =
  "Look up Evision IT's services and contact details, and start a project enquiry by email or WhatsApp.";

export const SKILL_MD = `---
name: ${SKILL_NAME}
description: ${SKILL_DESCRIPTION}
---

# Evision IT: services and project enquiries

Evision IT is an IT services company in Nugegoda, Sri Lanka: websites, mobile apps, e-commerce, digital marketing, cloud, networking, cybersecurity and managed IT.

## Getting facts

- Summary for agents: ${U}/llms.txt
- The home page as markdown: request \`${U}/\` with the header \`Accept: text/markdown\`.
- All pages: ${U}/sitemap.xml

## Starting an enquiry

There is no public API and no online checkout. Enquiries go to the team directly.

1. Collect the person's name, what they need built or fixed, and how to reach them.
2. Either write an email to ${contact.email}, or build a WhatsApp link: \`${siteConfig.links.whatsapp}?text=<url-encoded message>\`. The contact page is ${U}/en/contact.
3. Give the draft or link to the person to send. Do not send messages on their behalf without their say-so.
`;
