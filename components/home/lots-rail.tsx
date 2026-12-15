"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/config";
import type { HomeCopy } from "@/lib/i18n/home-copy";

interface LotsRailProps {
  copy: HomeCopy["lots"];
  locale: Locale;
}

/**
 * The terraces as a horizontal rail. Native scroll-snap does the physics on
 * touch (momentum, rubber band); mouse users get drag with a flick that glides
 * and then snaps. The next lot always peeks so the rail reads as swipeable.
 */
export function LotsRail({ copy, locale }: LotsRailProps) {
  const railRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const count = copy.items.length;

  // Track which lot is in view to drive the page dots.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const items = Array.from(rail.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(items.indexOf(e.target as HTMLElement));
        }
      },
      { root: rail, threshold: 0.6 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Lot links in the hero (#lot-x) land here: scroll the rail, not the page sideways.
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id.startsWith("lot-") ? document.getElementById(id) : null;
      if (!el || !railRef.current) return;
      el.scrollIntoView({ block: "nearest", inline: "start" });
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  const scrollToIndex = useCallback((i: number) => {
    const rail = railRef.current;
    const target = rail?.children[Math.max(0, Math.min(i, rail.children.length - 1))] as
      | HTMLElement
      | undefined;
    target?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  }, []);

  // Mouse drag with momentum. Touch and pen keep native scrolling.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let down = false;
    let moved = false;
    let startX = 0;
    let startScroll = 0;
    let lastX = 0;
    let lastT = 0;
    let v = 0;
    let raf = 0;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || down) return;
      cancelAnimationFrame(raf);
      down = true;
      moved = false;
      startX = lastX = e.clientX;
      startScroll = rail.scrollLeft;
      lastT = performance.now();
      v = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        rail.setPointerCapture(e.pointerId);
        rail.dataset.dragging = "";
      }
      if (!moved) return;
      const now = performance.now();
      v = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
      rail.scrollLeft = startScroll - dx;
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      if (!moved) return;
      if (rail.hasPointerCapture(e.pointerId)) rail.releasePointerCapture(e.pointerId);
      // Glide: decay the release velocity, then hand back to scroll-snap.
      let vel = -v * 16;
      const glide = () => {
        vel *= 0.92;
        rail.scrollLeft += vel;
        if (Math.abs(vel) > 0.5) raf = requestAnimationFrame(glide);
        else delete rail.dataset.dragging;
      };
      raf = requestAnimationFrame(glide);
    };
    // A drag should not also click the card underneath.
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };

    rail.addEventListener("pointerdown", onDown);
    rail.addEventListener("pointermove", onMove);
    rail.addEventListener("pointerup", onUp);
    rail.addEventListener("pointercancel", onUp);
    rail.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      rail.removeEventListener("pointerdown", onDown);
      rail.removeEventListener("pointermove", onMove);
      rail.removeEventListener("pointerup", onUp);
      rail.removeEventListener("pointercancel", onUp);
      rail.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <div className="lots" role="region" aria-roledescription="carousel" aria-label={copy.title}>
      <ol ref={railRef} className="lots__rail" tabIndex={0} aria-label={copy.hint}>
        {copy.items.map((item, i) => (
          <li
            key={item.key}
            id={`lot-${item.key}`}
            className="lot"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
          >
            <article className="lot__card">
              <p className="lot__no">T{i + 1}</p>
              <h3 className="lot__name">{item.name}</h3>
              <p className="lot__body">{item.body}</p>
              <ul className="lot__points">
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Link href={`/${locale}${item.href}`} className="lot__link">
                {copy.more}
                <ArrowRight aria-hidden className="rtl:-scale-x-100" />
              </Link>
            </article>
          </li>
        ))}
      </ol>

      <div className="lots__controls">
        <div className="lots__dots" aria-hidden="true">
          {copy.items.map((item, i) => (
            <span key={item.key} className="lots__dot" data-active={i === active || undefined} />
          ))}
        </div>
        <div className="lots__arrows">
          <button
            type="button"
            className="icon-btn press lots__arrow"
            onClick={() => scrollToIndex(active - 1)}
            disabled={active === 0}
            aria-label={copy.prev}
          >
            <ArrowLeft aria-hidden className="rtl:-scale-x-100" />
          </button>
          <button
            type="button"
            className="icon-btn press lots__arrow"
            onClick={() => scrollToIndex(active + 1)}
            disabled={active === count - 1}
            aria-label={copy.next}
          >
            <ArrowRight aria-hidden className="rtl:-scale-x-100" />
          </button>
        </div>
      </div>
    </div>
  );
}
