import { type Locale } from "@/lib/config";
import { getDictionary, getValidLocale } from "@/lib/i18n/get-dict";
import PrivacyContent from "./content";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const dict = await getDictionary(locale);

  return {
    title: `${dict.privacy.title} | Evision IT`,
    description: `${dict.privacy.introduction} - Learn how Evision IT collects, uses, and protects your personal data.`,
    robots: "noindex,follow",
    openGraph: {
      title: `${dict.privacy.title} | Evision IT`,
      description: `${dict.privacy.introduction} - Learn how Evision IT protects your data.`,
      type: "website",
    },
  };
}

export default async function PrivacyPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const dict = await getDictionary(locale);

  return (
    <>
      <PrivacyContent locale={locale} dict={dict} />
    </>
  );
}
