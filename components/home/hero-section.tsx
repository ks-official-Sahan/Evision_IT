import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EstateCanvas } from "@/components/home/estate-canvas";
import { WhatsAppIcon } from "@/components/home/icons";
import { siteConfig, type Locale } from "@/lib/config";
import type { HomeCopy } from "@/lib/i18n/home-copy";

interface HeroSectionProps {
  copy: HomeCopy;
  locale: Locale;
}

export function HeroSection({ copy, locale }: HeroSectionProps) {
  const { hero, lots } = copy;

  return (
    <section className="estate-hero" aria-labelledby="hero-title">
      <div className="estate-hero__poster" aria-hidden="true" />
      <EstateCanvas className="estate-hero__canvas" />
      <div className="estate-hero__scrim" aria-hidden="true" />

      <div className="estate-hero__inner">
        <div className="estate-hero__copy">
          <h1 id="hero-title" className="estate-hero__title">
            <span className="estate-hero__line">
              <span>{hero.titleA}</span>
            </span>
            <span className="estate-hero__line">
              <span>{hero.titleB}</span>
            </span>
          </h1>
          <p className="estate-hero__lede">{hero.lede}</p>

          <div className="estate-hero__actions">
            <Button asChild size="lg">
              <Link href={`/${locale}/contact?type=meeting`}>
                {hero.cta}
                <ArrowRight aria-hidden className="rtl:-scale-x-100" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={siteConfig.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                {hero.whatsapp}
              </a>
            </Button>
          </div>

          <p className="estate-hero__fact">
            <span>{hero.place}</span>
            <span aria-hidden="true">·</span>
            <a href={`tel:${siteConfig.contact.phone}`} dir="ltr">
              {siteConfig.contact.phoneDisplay}
            </a>
          </p>
        </div>

        {/* Spatial browsing: every lot on the hillside is one tap away. */}
        <nav className="estate-hero__lots" aria-label={hero.jump}>
          <ol>
            {lots.items.map((item, i) => (
              <li key={item.key}>
                <a href={`#lot-${item.key}`} className="lot-tag">
                  <span className="lot-tag__no">T{i + 1}</span>
                  <span className="lot-tag__name">{item.short}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
