import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { siteConfig, SUPPORTED_LOCALES, type Locale } from "@/lib/config";
import { getDictionary } from "@/lib/i18n/get-dict";
import type { HomeCopy } from "@/lib/i18n/home-copy";
import { ProcessClimb } from "@/components/home/home-sections";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { Button } from "@/components/ui/button";

interface HowWeWorkCopy {
  metaTitle: string;
  metaDescription: string;
  title: string;
  lede: string;
  engageTitle: string;
  engageIntro: string;
  engagements: { name: string; body: string; fit: string }[];
  includedTitle: string;
  included: string[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
}

type PageProps = { params: Promise<{ lang: string }> };

async function load(params: PageProps["params"]) {
  const { lang } = await params;
  if (!SUPPORTED_LOCALES.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  return {
    locale,
    copy: dict.howWeWork as HowWeWorkCopy,
    home: dict.home as HomeCopy,
    nav: dict.nav as Record<string, string>,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, copy } = await load(params);
  const url = `${siteConfig.url}/${locale}/how-we-work`;
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        SUPPORTED_LOCALES.map((l) => [l, `${siteConfig.url}/${l}/how-we-work`]),
      ),
    },
    openGraph: { title: copy.metaTitle, description: copy.metaDescription, url },
  };
}

export default async function HowWeWorkPage({ params }: PageProps) {
  const { locale, copy, home, nav } = await load(params);

  return (
    <>
      <section className="estate-section" aria-labelledby="hww-title">
        <div className="estate-wrap">
          <Breadcrumbs items={[{ label: nav.howWeWork, href: "/how-we-work" }]} locale={locale} />
          <header className="estate-head">
            <h1 id="hww-title">{copy.title}</h1>
            <p>{copy.lede}</p>
          </header>
        </div>
      </section>

      <ProcessClimb copy={home} />

      <section className="estate-section estate-section--field" aria-labelledby="engage-title">
        <div className="estate-wrap">
          <header className="estate-head">
            <h2 id="engage-title">{copy.engageTitle}</h2>
            <p>{copy.engageIntro}</p>
          </header>
          <ul className="engage">
            {copy.engagements.map((e) => (
              <li key={e.name} className="lot__card engage__card">
                <h3 className="lot__name">{e.name}</h3>
                <p className="lot__body">{e.body}</p>
                <p className="engage__fit">{e.fit}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="estate-section" aria-labelledby="included-title">
        <div className="estate-wrap">
          <header className="estate-head">
            <h2 id="included-title">{copy.includedTitle}</h2>
          </header>
          <ul className="included">
            {copy.included.map((item) => (
              <li key={item}>
                <Check aria-hidden className="included__tick" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="estate-close" aria-labelledby="hww-cta">
        <div className="estate-wrap estate-close__inner">
          <h2 id="hww-cta" className="estate-close__title">{copy.ctaTitle}</h2>
          <p className="estate-close__body">{copy.ctaBody}</p>
          <Button asChild size="lg" className="estate-close__cta">
            <Link href={`/${locale}/contact`}>
              {copy.ctaButton}
              <ArrowRight aria-hidden className="rtl:-scale-x-100" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
