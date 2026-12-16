"use client";

import * as React from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { usePathname } from "next/navigation";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, type Locale } from "@/lib/config";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import ThemeSwitcher from "@/components/layout/theme-switcher";

type NavLabels = Record<string, string>;

// Four destinations; Contact lives in the action pill (Hick's law).
const NAV = [
  { href: "/services", key: "services" },
  { href: "/how-we-work", key: "howWeWork" },
  { href: "/company", key: "company" },
  { href: "/blog", key: "blog" },
] as const;

interface SiteHeaderProps {
  locale?: Locale;
  labels?: NavLabels;
}

export function SiteHeader({ locale = "en", labels = {} }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const t = (key: string, fallback: string) => labels[key] ?? fallback;
  const contactLabel = t("contact", "Contact");

  // Shrink what you see: the shell is clipped to the visible viewport and
  // scales about its centre, so the card keeps the same view. The clip stays
  // until the close transition ends, or the rest of the page would flash in.
  React.useEffect(() => {
    const shell = document.querySelector<HTMLElement>("[data-page-shell]");
    if (!shell) return;
    if (open) {
      const top = window.scrollY;
      // "ready" turns on the scroll lock and a square clip; measure after it,
      // since locking scroll can change the page's layout height.
      shell.dataset.menu = "ready";
      const vh = window.innerHeight;
      shell.style.setProperty("--menu-origin-y", `${top + vh / 2}px`);
      shell.style.setProperty("--menu-clip-top", `${top}px`);
      shell.style.setProperty(
        "--menu-clip-bottom",
        `${Math.max(0, shell.offsetHeight - top - vh)}px`,
      );
      if (window.scrollY !== top) window.scrollTo(0, top);
      void shell.offsetWidth; // commit the square clip so the corners round in
      shell.dataset.menu = "open";
      return;
    }
    if (shell.dataset.menu !== "open") return;
    shell.dataset.menu = "closing";
    const done = () => {
      if (shell.dataset.menu === "closing") delete shell.dataset.menu;
    };
    const onEnd = (e: TransitionEvent) => {
      if (e.target === shell && e.propertyName === "transform") done();
    };
    shell.addEventListener("transitionend", onEnd);
    const timer = window.setTimeout(done, 700); // reduced motion or desktop: no transition fires
    return () => {
      shell.removeEventListener("transitionend", onEnd);
      window.clearTimeout(timer);
    };
  }, [open]);

  // Close the menu when the route changes.
  const [menuPath, setMenuPath] = React.useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  const links = NAV.map((item) => ({
    ...item,
    url: `/${locale}${item.href}`,
    label: t(item.key, item.key),
    active: pathname.startsWith(`/${locale}${item.href}`),
  }));

  return (
    <header className="site-header sticky top-0 z-50 w-full">
      <div className="mx-auto flex h-[var(--header-h)] max-w-[88rem] items-center gap-4 px-5 sm:px-8">
        <Link
          href={`/${locale}`}
          className="press -ms-2 flex h-12 shrink-0 items-center rounded-full px-2"
          aria-label={`${siteConfig.name}, home`}
        >
          <Logo />
        </Link>

        <nav
          aria-label="Main"
          className="mx-auto hidden items-center gap-1 lg:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.url}
              aria-current={link.active ? "page" : undefined}
              className="nav-link"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-1 lg:ms-0">
          <LanguageSwitcher
            currentLocale={locale}
            variant="ghost"
            className="hidden sm:inline-flex"
          />
          <ThemeSwitcher />
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href={`/${locale}/contact`}>
              {contactLabel}
              <ArrowRight aria-hidden className="rtl:-scale-x-100" />
            </Link>
          </Button>

          <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
            <DialogPrimitive.Trigger asChild>
              <button
                type="button"
                className="menu-toggle press icon-btn lg:hidden"
                aria-label="Open menu"
              >
                <span aria-hidden />
                <span aria-hidden />
              </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Content
                className="push-menu"
                dir={locale === "ar" ? "rtl" : "ltr"}
                lang={locale}
                aria-describedby={undefined}
              >
                <div className="flex items-center justify-between">
                  <DialogPrimitive.Title className="text-sm font-medium text-muted-foreground">
                    {siteConfig.name}
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Close
                    className="menu-toggle press icon-btn"
                    data-open
                    aria-label="Close menu"
                  >
                    <span aria-hidden />
                    <span aria-hidden />
                  </DialogPrimitive.Close>
                </div>

                <nav aria-label="Main" className="mt-8 flex flex-col">
                  <Link
                    href={`/${locale}`}
                    className="push-menu__link"
                    aria-current={pathname === `/${locale}` ? "page" : undefined}
                  >
                    {t("home", "Home")}
                  </Link>
                  {links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.url}
                      aria-current={link.active ? "page" : undefined}
                      className="push-menu__link"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto flex flex-col gap-3 pt-8">
                  <Button asChild size="lg" className="w-full">
                    <Link href={`/${locale}/contact`}>
                      {contactLabel}
                      <ArrowRight aria-hidden className="rtl:-scale-x-100" />
                    </Link>
                  </Button>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="text-sm font-medium text-muted-foreground tabular-nums"
                      dir="ltr"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    <LanguageSwitcher currentLocale={locale} variant="ghost" />
                  </div>
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </div>
    </header>
  );
}
