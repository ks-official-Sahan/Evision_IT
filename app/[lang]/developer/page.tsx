import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandWhatsapp,
} from "@tabler/icons-react";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig, DEFAULT_LOCALE } from "@/lib/config";
import { getValidLocale } from "@/lib/i18n/get-dict";
import { getGitHub } from "@/lib/github";
import { cn } from "@/lib/utils";
import DeveloperClient from "./client";

// sahansachintha.com is down; the .vercel.app address is the live portfolio.
const PORTFOLIO = "https://sahansachintha.vercel.app";
const CV = `${PORTFOLIO}/cv`;
const GITHUB = "https://github.com/ks-official-sahan";
const LINKEDIN = "https://www.linkedin.com/in/sahan-sachintha";
const WHATSAPP = `https://wa.me/94768701148?text=${encodeURIComponent(
  `Hello Sahan. I want to contact you. I saw your portfolio from ${siteConfig.name}.`,
)}`;

const TITLE = "Sahan Sachintha – Full-Stack Software Engineer";
const DESCRIPTION = `Sahan Sachintha, the full-stack software engineer at Datalake Creative who built the ${siteConfig.name} site. Web and mobile products with Next.js, React Native (Expo) and TypeScript. Selected work, GitHub activity and contact.`;
// The page is English only, so every locale points at the default-locale URL.
const URL = `${siteConfig.url}/${DEFAULT_LOCALE}/developer`;
const OG = `${siteConfig.url}/developer/og`;
const PERSON_ID = "https://sahansachintha.com/#person";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  // Replaces the layout's alternates, so no hreflang links are emitted.
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: siteConfig.name,
    locale: "en_US",
    images: [{ url: OG, width: 1200, height: 630, alt: TITLE }],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG],
  },
  robots: { index: true, follow: true },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  // One identity across every site Sahan built, so search engines and assistants merge them.
  "@id": PERSON_ID,
  name: "Sahan Sachintha",
  jobTitle: "Full-Stack Software Engineer",
  description: DESCRIPTION,
  url: PORTFOLIO,
  image: "https://github.com/ks-official-sahan.png",
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "React Native",
    "Flutter",
    "PostgreSQL",
    "Prisma",
    "Docker",
    "Web performance",
    "Technical SEO",
  ],
  sameAs: [
    GITHUB,
    LINKEDIN,
    "https://x.com/SahanSubasingha",
    "https://sahansachintha.com",
    "https://www.sahansachintha.com",
    PORTFOLIO,
  ],
};

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${URL}#profile`,
  url: URL,
  name: TITLE,
  inLanguage: "en",
  mainEntity: { "@id": PERSON_ID },
  primaryImageOfPage: OG,
};

const contacts = [
  { name: "GitHub", href: GITHUB, Icon: IconBrandGithub },
  { name: "LinkedIn", href: LINKEDIN, Icon: IconBrandLinkedin },
  { name: "Email", href: "mailto:ks.official.sahan@gmail.com", Icon: Mail },
  { name: "WhatsApp", href: WHATSAPP, Icon: IconBrandWhatsapp },
];

export default async function DeveloperPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const locale = getValidLocale((await params).lang);
  const gh = await getGitHub();

  return (
    // English on every locale, so the text keeps its own language and direction.
    <div lang="en" dir="ltr">
      <JsonLd data={[person, profile]} />

      <section className="py-16 pt-24 lg:py-24 md:pt-32">
        <Container>
          <Breadcrumbs
            items={[{ label: "Developer", href: `/${DEFAULT_LOCALE}/developer` }]}
            locale={locale}
            className="mb-8"
          />
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-bold tracking-tight text-balance text-foreground md:text-5xl lg:text-6xl">
                Sahan Sachintha
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Full-stack software engineer at Datalake Creative, based in Sri Lanka and
                available for remote work. I designed and built this site for{" "}
                {siteConfig.name}, and I build web and mobile products, from the first
                sketch to production.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={PORTFOLIO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg" }), "h-11")}
                >
                  See my portfolio
                </a>
                <a
                  href={CV}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11")}
                >
                  Read my CV
                </a>
              </div>
            </div>

            <ul
              aria-label="Contact"
              className="divide-y divide-border border-y border-border lg:col-span-4 lg:col-start-9"
            >
              {contacts.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex min-h-14 items-center gap-4 rounded-sm text-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <Icon className="size-5 shrink-0" aria-hidden />
                    <span className="flex-1">{name}</span>
                    <ArrowUpRight
                      className="size-4 shrink-0 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <DeveloperClient initial={gh} />
    </div>
  );
}
