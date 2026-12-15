"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/config";
import type { HomeCopy } from "@/lib/i18n/home-copy";

interface GoalPickerProps {
  copy: HomeCopy["goal"];
  locale: Locale;
}

/**
 * Four goals, one open answer. The first goal is selected by default so the
 * panel is never empty, and the choice is carried to the contact form.
 */
export function GoalPicker({ copy, locale }: GoalPickerProps) {
  const [index, setIndex] = useState(0);
  const baseId = useId();
  const current = copy.items[index];

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const dir = e.currentTarget.closest("[dir=rtl]") ? -1 : 1;
    const step =
      e.key === "ArrowRight" ? dir : e.key === "ArrowLeft" ? -dir : e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + copy.items.length) % copy.items.length;
    setIndex(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <div className="goal">
      <div className="goal__chips" role="tablist" aria-label={copy.title} onKeyDown={onKeyDown}>
        {copy.items.map((item, i) => (
          <button
            key={item.topic}
            id={`${baseId}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === index ? 0 : -1}
            className="goal__chip press"
            onClick={() => setIndex(i)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${index}`}
        className="goal__panel"
      >
        <p key={current.topic} className="goal__answer">
          {current.body}
        </p>
        <div className="goal__action">
          <Button asChild size="lg">
            <Link href={`/${locale}/contact?topic=${current.topic}`}>
              {copy.cta}
              <ArrowRight aria-hidden className="rtl:-scale-x-100" />
            </Link>
          </Button>
          <p className="goal__note">{copy.note}</p>
        </div>
      </div>
    </div>
  );
}
