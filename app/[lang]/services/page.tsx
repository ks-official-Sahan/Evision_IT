import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { type Locale, SUPPORTED_LOCALES, siteConfig } from "@/lib/config";
import { getValidLocale, getDictionary } from "@/lib/i18n/get-dict";
import { getAllServices } from "@/lib/cached-data";
import { PageHead } from "@/components/layout/page-head";
import { CloseSection } from "@/components/home/home-sections";
import type { HomeCopy } from "@/lib/i18n/home-copy";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;

  return {
    title: "IT services: websites, apps, cloud and security",
    description:
      "Websites, mobile apps, online stores, cloud, networks and security from Evision IT, a Sri Lankan IT company in Nugegoda. Nine services, grouped into build and run.",
    openGraph: {
      title: `Services | ${siteConfig.name}`,
      description:
        "Websites, mobile apps, online stores, cloud, networks and security from Evision IT, a Sri Lankan IT company in Nugegoda. Nine services, grouped into build and run.",
      url: `${siteConfig.url}/${locale}/services`,
      siteName: siteConfig.name,
    },
    alternates: {
      canonical: `${siteConfig.url}/${locale}/services`,
      languages: Object.fromEntries(
        SUPPORTED_LOCALES.map((l) => [l, `${siteConfig.url}/${l}/services`]),
      ),
    },
  };
}

export default async function ServicesPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const dict = await getDictionary(locale);
  const t = dict.servicesPage;
  const services = getAllServices();
  const groups = [
    {
      id: "build",
      title: t.build,
      body: t.buildBody,
      items: services.filter((s) => s.category === "digital"),
    },
    {
      id: "run",
      title: t.run,
      body: t.runBody,
      items: services.filter((s) => s.category !== "digital"),
    },
  ];

  return (
    <>
      <PageHead
        id="services-title"
        locale={locale}
        crumbs={[{ label: dict.nav?.services || "Services", href: `/${locale}/services` }]}
        title={t.headline}
        lede={t.lede}
      />

      <section className="estate-section" aria-label={dict.nav?.services || "Services"}>
        <div className="estate-wrap">
          {groups.map((g) => (
            <div key={g.id} id={g.id} className="group">
              <div className="estate-head">
                <h2 id={`${g.id}-title`}>{g.title}</h2>
                <p>{g.body}</p>
              </div>
              <div className="rows" aria-labelledby={`${g.id}-title`}>
                {g.items.map((s) => (
                  <Link key={s.slug} href={`/${locale}/services/${s.slug}`} className="row">
                    <h3 className="row__name" lang="en">{s.title}</h3>
                    <p className="row__body" lang="en">{s.excerpt}</p>
                    <span className="row__go" aria-hidden="true">
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CloseSection copy={dict.home as HomeCopy} locale={locale} />
    </>
  );
}
