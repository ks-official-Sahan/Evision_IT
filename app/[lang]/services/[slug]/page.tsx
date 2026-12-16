import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { type Locale, SUPPORTED_LOCALES, siteConfig } from "@/lib/config";
import { JsonLd } from "@/components/seo/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { PageHead } from "@/components/layout/page-head";
import { CloseSection } from "@/components/home/home-sections";
import { getValidLocale, getDictionary } from "@/lib/i18n/get-dict";
import type { HomeCopy } from "@/lib/i18n/home-copy";
import { faqSchema } from "@/lib/json-ld";
import {
  getServiceBySlug,
  getRelatedServices,
  getAllServices,
} from "@/lib/cached-data";
import { ArrowRight, Check } from "lucide-react";

interface PageProps {
  params: Promise<{
    lang: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const services = getAllServices();
  const params = [];

  for (const locale of SUPPORTED_LOCALES) {
    for (const service of services) {
      params.push({
        lang: locale,
        slug: service.slug,
      });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = getValidLocale(lang) as Locale;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: service.excerpt,
    openGraph: {
      title: `${service.title} | ${siteConfig.name}`,
      description: service.excerpt,
      url: `${siteConfig.url}/en/services/${slug}`,
      siteName: siteConfig.name,
      type: "article",
    },
    alternates: {
      // Service details are English-only: every locale path points at /en.
      canonical: `${siteConfig.url}/en/services/${slug}`,
      languages: {
        en: `${siteConfig.url}/en/services/${slug}`,
        "x-default": `${siteConfig.url}/en/services/${slug}`,
      },
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { lang, slug } = await params;
  const locale = getValidLocale(lang) as Locale;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const dict = await getDictionary(locale);
  const related = getRelatedServices(service.relatedServices || []);
  const url = `${siteConfig.url}/en/services/${slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.excerpt,
    url,
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    serviceType: service.title,
    // Based in Sri Lanka; clients abroad are served remotely.
    areaServed: [{ "@type": "Country", name: "Sri Lanka" }],
  };
  const tick = <Check aria-hidden className="included__tick" />;

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(service.faqs)} />

      <div lang="en" dir="ltr">
        <PageHead
          id="service-title"
          locale={locale}
          crumbs={[
            { label: dict.nav?.services || "Services", href: `/${locale}/services` },
            { label: service.shortTitle || service.title, href: `/${locale}/services/${slug}` },
          ]}
          title={service.title}
          lede={service.description}
          aside={
            <div className="facts">
              <h2 className="facts__title">What&apos;s included</h2>
              <ul className="included">
                {service.features.map((f) => (
                  <li key={f}>
                    {tick}
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          }
        >
          <Button asChild size="lg">
            <Link href={`/${locale}/contact?topic=${slug}`}>
              Talk to us about this
              <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Link href={`/${locale}/how-we-work`} className="text-link">
            How a project runs
          </Link>
        </PageHead>

        {service.problems?.length ? (
          <section className="estate-section" aria-labelledby="problems-title">
            <div className="estate-wrap group">
              <div className="estate-head">
                <h2 id="problems-title">Problems this solves</h2>
              </div>
              <ul className="plain-list">
                {service.problems.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="estate-section" aria-labelledby="benefits-title">
          <div className="estate-wrap group">
            <div className="estate-head">
              <h2 id="benefits-title">What you get out of it</h2>
            </div>
            <ul className="included">
              {service.benefits.map((b) => (
                <li key={b}>
                  {tick}
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {service.process?.length ? (
          <section className="estate-section estate-section--field" aria-labelledby="steps-title">
            <div className="estate-wrap">
              <div className="estate-head">
                <h2 id="steps-title">How the work runs</h2>
              </div>
              <ol className="climb" style={{ "--steps": service.process.length } as React.CSSProperties}>
                {service.process.map((step, i) => (
                  <li key={step.title} className="climb__step">
                    <span className="climb__marker" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="climb__name">{step.title}</h3>
                      <p className="climb__body">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        {service.deliverables?.length ? (
          <section className="estate-section" aria-labelledby="deliverables-title">
            <div className="estate-wrap group">
              <div className="estate-head">
                <h2 id="deliverables-title">What you receive</h2>
              </div>
              <ul className="included">
                {service.deliverables.map((d) => (
                  <li key={d}>
                    {tick}
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {service.faqs.length ? (
          <section className="estate-section estate-section--field" aria-labelledby="faq-title">
            <div className="estate-wrap estate-faq">
              <div className="estate-head">
                <h2 id="faq-title">Common questions</h2>
              </div>
              <Accordion type="single" collapsible defaultValue="faq-0" className="estate-faq__list">
                {service.faqs.map((f, i) => (
                  <AccordionItem key={f.question} value={`faq-${i}`} className="estate-faq__item">
                    <AccordionTrigger className="estate-faq__q">{f.question}</AccordionTrigger>
                    <AccordionContent className="estate-faq__a">{f.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        ) : null}

        {related.length ? (
          <section className="estate-section" aria-labelledby="related-title">
            <div className="estate-wrap group">
              <div className="estate-head">
                <h2 id="related-title">Often paired with</h2>
              </div>
              <div className="rows">
                {related.map((r) => (
                  <Link key={r.slug} href={`/${locale}/services/${r.slug}`} className="row">
                    <h3 className="row__name">{r.title}</h3>
                    <p className="row__body">{r.excerpt}</p>
                    <span className="row__go" aria-hidden="true">
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </div>

      <CloseSection copy={dict.home as HomeCopy} locale={locale} />
    </>
  );
}
