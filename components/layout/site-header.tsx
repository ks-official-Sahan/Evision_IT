"use client";

import * as React from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { usePathname } from "next/navigation";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, type Locale } from "@/lib/config";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import ThemeSwitcher from "@/components/layout/theme-switcher";

type NavLabels = Record<string, string>;

// Five destinations; Contact lives in the action pill (Hick's law).
const NAV = [
  { href: "/services", key: "services" },
  { href: "/solutions", key: "solutions" },
  { href: "/case-studies", key: "caseStudies" },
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

  // Push, don't cover: the page shell slides aside and shrinks to 86%,
  // pivoting on whatever part of the page is in view.
  React.useEffect(() => {
    const shell = document.querySelector<HTMLElement>("[data-page-shell]");
    if (!shell) return;
    if (open) {
      shell.style.setProperty(
        "--menu-origin-y",
        `${window.scrollY + window.innerHeight / 2}px`,
      );
      shell.dataset.menu = "open";
    } else {
      delete shell.dataset.menu;
    }
  }, [open]);

  // Close the menu when the route changes.
  React.useEffect(() => setOpen(false), [pathname]);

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
