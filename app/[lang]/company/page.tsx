import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { type Locale, SUPPORTED_LOCALES, siteConfig } from "@/lib/config";
import { getDictionary, getValidLocale } from "@/lib/i18n/get-dict";
import type { HomeCopy } from "@/lib/i18n/home-copy";
import { PageHead } from "@/components/layout/page-head";
import { CloseSection } from "@/components/home/home-sections";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const t = (await getDictionary(locale)).company;
  const url = `${siteConfig.url}/${locale}/company`;

  return {
    title: t.title,
    description: t.subtitle,
    openGraph: { title: t.title, description: t.subtitle, url, type: "website" },
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        SUPPORTED_LOCALES.map((l) => [l, `${siteConfig.url}/${l}/company`]),
      ),
    },
  };
}

export default async function CompanyPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const dict = await getDictionary(locale);
  const t = dict.company;
  const sp = dict.servicesPage;

  const work = [
    { id: "build", href: `/${locale}/services#build`, name: sp.build, body: sp.buildBody },
    { id: "run", href: `/${locale}/services#run`, name: sp.run, body: sp.runBody },
  ];
  const proof = [
    { href: `/${locale}/how-we-work`, name: t.howLink, body: t.howLinkBody },
    { href: `/${locale}/developer`, name: t.codeLink, body: t.codeLinkBody },
  ];

  return (
    <>
      <PageHead
        id="company-title"
        locale={locale}
        crumbs={[{ label: dict.nav?.company || "Company", href: `/${locale}/company` }]}
        title={t.headline}
        lede={t.subtitle}
        aside={
          <div className="facts">
            <h2 className="facts__title">{t.factsTitle}</h2>
            <ul className="included">
              {t.facts.map((f: string) => (
                <li key={f}>
                  <Check className="included__tick" size={18} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {[
        { id: "what", title: t.doTitle, body: t.doBody, items: work },
        { id: "proof", title: t.workTitle, body: t.workBody, items: proof },
      ].map((g, i) => (
        <section
          key={g.id}
          className={i ? "estate-section estate-section--field" : "estate-section"}
          aria-labelledby={`${g.id}-title`}
        >
          <div className="estate-wrap group">
            <div className="estate-head">
              <h2 id={`${g.id}-title`}>{g.title}</h2>
              <p>{g.body}</p>
            </div>
            <div className="rows">
              {g.items.map((r) => (
                <Link key={r.href} href={r.href} className="row">
                  <h3 className="row__name">{r.name}</h3>
                  <p className="row__body">{r.body}</p>
                  <span className="row__go" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CloseSection copy={dict.home as HomeCopy} locale={locale} />
    </>
  );
}
