import { type Locale } from "@/lib/config";
import { getDictionary, getValidLocale } from "@/lib/i18n/get-dict";
import TermsContent from "./content";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const dict = await getDictionary(locale);

  return {
    title: `${dict.terms.title} | Evision IT`,
    description: `${dict.terms.acceptance} - Review Evision IT's terms of service, acceptable use policy, and legal agreements for using our services.`,
    robots: "noindex,follow",
    openGraph: {
      title: `${dict.terms.title} | Evision IT`,
      description: `${dict.terms.acceptance} - Legal terms for using Evision IT services.`,
      type: "website",
    },
  };
}

export default async function TermsPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const dict = await getDictionary(locale);

  return (
    <>
      <TermsContent locale={locale} dict={dict} />
    </>
  );
}
