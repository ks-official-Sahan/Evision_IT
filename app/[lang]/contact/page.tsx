import type { Metadata } from "next";
import { type Locale, SUPPORTED_LOCALES, siteConfig } from "@/lib/config";
import { getDictionary, getValidLocale } from "@/lib/i18n/get-dict";
import { PageHead } from "@/components/layout/page-head";
import { JsonLd } from "@/components/seo/json-ld";
import { ContactForm, type ContactFormCopy } from "@/components/forms/contact-form";
import { getAllServices } from "@/lib/cached-data";
import { contactPageSchema } from "@/lib/json-ld";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const t = (await getDictionary(locale)).contact;
  const url = `${siteConfig.url}/${locale}/contact`;

  return {
    title: t.title,
    description: t.heroDescription,
    openGraph: { title: t.heroTitle, description: t.heroDescription, url, type: "website" },
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        SUPPORTED_LOCALES.map((l) => [l, `${siteConfig.url}/${l}/contact`]),
      ),
    },
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const dict = await getDictionary(locale);
  const t = dict.contact;
  const services = (await getAllServices()).map((s) => ({ slug: s.slug, title: s.title }));
  const { email, phone, phoneDisplay, address } = siteConfig.contact;

  const details = [
    { label: t.email, value: email, href: `mailto:${email}` },
    { label: t.phone, value: phoneDisplay || phone, href: `tel:${phone}`, ltr: true },
    {
      label: t.address,
      value: address,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
      external: true,
    },
    { label: t.businessHours, value: t.mondayFriday },
  ];

  return (
    <>
      <JsonLd data={contactPageSchema(locale)} />
      <PageHead
        id="contact-title"
        locale={locale}
        crumbs={[{ label: dict.nav?.contact || "Contact", href: `/${locale}/contact` }]}
        title={t.heroTitle}
        lede={t.heroDescription}
        aside={
          <ContactForm locale={locale} copy={t.form as ContactFormCopy} services={services} />
        }
      >
        <dl className="contact-list">
          {details.map((d) => (
            <div key={d.label} className="contact-list__item">
              <dt>{d.label}</dt>
              <dd dir={d.ltr ? "ltr" : undefined}>
                {d.href ? (
                  <a
                    href={d.href}
                    {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </PageHead>
    </>
  );
}
