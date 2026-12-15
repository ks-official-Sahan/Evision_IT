import {
  getDictionary,
  getValidLocale,
  type Dictionary,
} from "@/lib/i18n/get-dict";
import { type Locale } from "@/lib/config";
import { HeroSection } from "@/components/home/hero-section";
import {
  CloseSection,
  FaqSection,
  GoalSection,
  LotsSection,
  ProcessClimb,
} from "@/components/home/home-sections";
import type { HomeCopy } from "@/lib/i18n/home-copy";

interface PageProps {
  params: Promise<{ lang: string }>;
}

function homeCopy(dict: Dictionary) {
  return {
    copy: dict.home as HomeCopy,
    faq: (dict.faq ?? {}) as Record<string, string>,
  };
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const { copy } = homeCopy(await getDictionary(locale));

  return {
    title: `${copy.hero.titleA} ${copy.hero.titleB}`.replace(/\.$/, ""),
    description: copy.hero.lede,
  };
}

export default async function HomePage({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const { copy, faq } = homeCopy(await getDictionary(locale));

  return (
    <>
      <HeroSection copy={copy} locale={locale} />
      <LotsSection copy={copy} locale={locale} />
      <GoalSection copy={copy} locale={locale} />
      <ProcessClimb copy={copy} />
      <FaqSection copy={copy} faq={faq} />
      <CloseSection copy={copy} locale={locale} />
    </>
  );
}
