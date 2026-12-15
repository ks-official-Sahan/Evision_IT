import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { LotsRail } from "@/components/home/lots-rail";
import { GoalPicker } from "@/components/home/goal-picker";
import { WhatsAppIcon } from "@/components/home/icons";
import { faqSchema } from "@/lib/json-ld";
import { siteConfig, type Locale } from "@/lib/config";
import type { HomeCopy } from "@/lib/i18n/home-copy";

interface SectionProps {
  copy: HomeCopy;
  locale: Locale;
}

function SectionHead({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <header className="estate-head">
      <h2 id={id}>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </header>
  );
}

export function LotsSection({ copy, locale }: SectionProps) {
  return (
    <section className="estate-section" aria-labelledby="lots-title" id="services">
      <div className="estate-wrap">
        <SectionHead id="lots-title" title={copy.lots.title} intro={copy.lots.intro} />
      </div>
      <LotsRail copy={copy.lots} locale={locale} />
    </section>
  );
}

export function GoalSection({ copy, locale }: SectionProps) {
  return (
    <section className="estate-section estate-section--field" aria-labelledby="goal-title">
      <div className="estate-wrap">
        <SectionHead id="goal-title" title={copy.goal.title} intro={copy.goal.intro} />
        <GoalPicker copy={copy.goal} locale={locale} />
      </div>
    </section>
  );
}

export function ProcessClimb({ copy }: { copy: HomeCopy }) {
  const { process } = copy;
  return (
    <section className="estate-section" aria-labelledby="process-title">
      <div className="estate-wrap">
        <SectionHead id="process-title" title={process.title} intro={process.intro} />
        <ol className="climb">
          {process.steps.map((step, i) => (
            <li key={step.name} className="climb__step" data-current={i === 0 || undefined}>
              <span className="climb__marker" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="climb__name">
                  {step.name}
                  {i === 0 ? <span className="climb__here">{process.here}</span> : null}
                </h3>
                <p className="climb__body">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type FaqDict = Record<string, string>;

export function FaqSection({ copy, faq }: { copy: HomeCopy; faq: FaqDict }) {
  const items = [1, 2, 3, 4, 5, 6]
    .map((n) => ({ question: faq[`q${n}`], answer: faq[`a${n}`] }))
    .filter((f) => f.question && f.answer);

  return (
    <section className="estate-section estate-section--field" aria-labelledby="faq-title">
      <JsonLd data={faqSchema(items)} />
      <div className="estate-wrap estate-faq">
        <SectionHead id="faq-title" title={copy.faq.title} />
        <Accordion type="single" collapsible defaultValue="faq-0" className="estate-faq__list">
          {items.map((item, i) => (
            <AccordionItem key={item.question} value={`faq-${i}`} className="estate-faq__item">
              <AccordionTrigger className="estate-faq__q">{item.question}</AccordionTrigger>
              <AccordionContent className="estate-faq__a">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function CloseSection({ copy, locale }: SectionProps) {
  const { close } = copy;
  const { phone, phoneDisplay, email } = siteConfig.contact;
  return (
    <section className="estate-close" aria-labelledby="close-title">
      <div className="estate-wrap estate-close__inner">
        <h2 id="close-title" className="estate-close__title">
          {close.title}
        </h2>
        <p className="estate-close__body">{close.body}</p>
        <Button asChild size="lg" className="estate-close__cta">
          <Link href={`/${locale}/contact?type=meeting`}>
            {close.cta}
            <ArrowRight aria-hidden className="rtl:-scale-x-100" />
          </Link>
        </Button>
        <p className="estate-close__or">{close.or}</p>
        <ul className="estate-close__direct">
          <li>
            <a href={siteConfig.links.whatsapp} target="_blank" rel="noopener noreferrer" className="direct press">
              <WhatsAppIcon />
              <span>{close.whatsapp}</span>
            </a>
          </li>
          <li>
            <a href={`tel:${phone}`} className="direct press">
              <Phone aria-hidden />
              <span dir="ltr">{phoneDisplay}</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${email}`} className="direct press">
              <Mail aria-hidden />
              <span>{email}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
