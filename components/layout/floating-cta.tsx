"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CalendarDays, Mail, MessageCircle, Phone, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/home/icons";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

interface FloatingCTAProps {
  locale?: string;
  labels?: { open: string; close: string; label: string; meeting?: string };
  className?: string;
}

/**
 * Quick contact. Shows only once the visitor has scrolled past the first
 * screen (the hero already carries the same actions), and never on /contact.
 * The actions fan out from the button and can be interrupted mid-motion.
 */
export function FloatingCTA({ locale = "en", labels, className }: FloatingCTAProps) {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const text = labels ?? { open: "Contact options", close: "Close contact options", label: "Quick contact" };

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const visible = window.scrollY > window.innerHeight * 0.85;
      setShown(visible);
      if (!visible) setOpen(false);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  if (pathname?.includes("/contact")) return null;

  const actions = [
    { id: "whatsapp", label: "WhatsApp", href: siteConfig.links.whatsapp, icon: WhatsAppIcon, external: true },
    { id: "call", label: siteConfig.contact.phoneDisplay, href: `tel:${siteConfig.contact.phone}`, icon: Phone },
    { id: "email", label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}`, icon: Mail },
    { id: "meeting", label: text.meeting ?? "Book a call", href: `/${locale}/contact?type=meeting`, icon: CalendarDays },
  ];

  return (
    <div
      ref={rootRef}
      className={cn("dock", className)}
      data-shown={shown || undefined}
      data-open={open || undefined}
      inert={!shown}
    >
      <ul id="dock-actions" className="dock__list" aria-label={text.label}>
        {actions.map((a, i) => {
          const Icon = a.icon;
          return (
            <li key={a.id} style={{ "--i": actions.length - 1 - i } as React.CSSProperties}>
              <a
                href={a.href}
                className="dock__action press"
                tabIndex={open ? 0 : -1}
                {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="dock__label" dir={a.id === "call" ? "ltr" : undefined}>
                  {a.label}
                </span>
                <span className="dock__icon">
                  <Icon aria-hidden />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        className="dock__toggle press"
        aria-expanded={open}
        aria-controls="dock-actions"
        aria-label={open ? text.close : text.open}
        onClick={() => setOpen((v) => !v)}
      >
        <MessageCircle aria-hidden className="dock__glyph dock__glyph--chat" />
        <X aria-hidden className="dock__glyph dock__glyph--x" />
      </button>
    </div>
  );
}
