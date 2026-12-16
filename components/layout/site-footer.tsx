import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { cacheLife } from "next/cache";
import { Container } from "@/components/ui/container";
import { siteConfig, DEFAULT_LOCALE, type Locale } from "@/lib/config";
import { getDictionary } from "@/lib/i18n/get-dict";
import { Linkedin, Facebook, Github, Mail, Phone, MapPin } from "lucide-react";

interface SiteFooterProps {
  locale?: Locale;
}

const getFooterLinks = (locale: Locale, nav: Record<string, string>) => ({
  build: [
    { label: "Web Development", href: `/${locale}/services/web-development` },
    { label: "Mobile Apps", href: `/${locale}/services/mobile-apps` },
    { label: "E-commerce", href: `/${locale}/services/e-commerce` },
    { label: "Digital Marketing", href: `/${locale}/services/digital-marketing` },
  ],
  run: [
    { label: "Cloud Solutions", href: `/${locale}/services/cloud-solutions` },
    { label: "Network Infrastructure", href: `/${locale}/services/network-infrastructure` },
    { label: "Cybersecurity", href: `/${locale}/services/cybersecurity` },
    { label: "Managed IT", href: `/${locale}/services/managed-it` },
  ],
  company: [
    { label: nav.company, href: `/${locale}/company` },
    { label: nav.howWeWork, href: `/${locale}/how-we-work` },
    { label: nav.blog, href: `/${locale}/blog` },
    { label: nav.contact, href: `/${locale}/contact` },
  ],
  legal: [
    { label: nav.privacy, href: `/${locale}/privacy` },
    { label: nav.terms, href: `/${locale}/terms` },
  ],
});

const socialLinks = [
  {
    icon: Linkedin,
    href: siteConfig.links.linkedin,
    label: "LinkedIn",
  },
  {
    icon: Facebook,
    href: siteConfig.links.facebook,
    label: "Facebook",
  },
  {
    icon: Github,
    href: siteConfig.links.github,
    label: "GitHub",
  },
];

export async function SiteFooter({ locale = "en" }: SiteFooterProps) {
  "use cache";
  cacheLife({ stale: 86400, revalidate: 604800, expire: 2592000 });

  const dict = await getDictionary(locale);
  const f = dict.footer;
  const footerLinks = getFooterLinks(locale, dict.nav);
  return (
    <footer className="border-t border-hairline bg-field">
      <Container>
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link href={`/${locale}`} className="inline-block">
          <Logo />
              </Link>
              <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
                {f.about}
              </p>
              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex min-h-11 items-center gap-2.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  {siteConfig.contact.email}
                </a>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="flex min-h-11 items-center gap-2.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="h-4 w-4" />
                  <span dir="ltr">{siteConfig.contact.phoneDisplay}</span>
                </a>
                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                  {siteConfig.contact.address}
                </p>
              </div>
              <div className="mt-6 flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press flex size-11 items-center justify-center rounded-full border border-hairline text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={social.label}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground">{dict.servicesPage.build}</h3>
              <ul className="mt-3" lang="en">
                {footerLinks.build.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-10 items-center text-[15px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-foreground">{dict.servicesPage.run}</h3>
              <ul className="mt-3" lang="en">
                {footerLinks.run.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-10 items-center text-[15px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-foreground">{f.company}</h3>
              <ul className="mt-3">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-10 items-center text-[15px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 font-display text-sm font-semibold text-foreground">{f.legal}</h3>
              <ul className="mt-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-10 items-center text-[15px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-hairline py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} {siteConfig.name}. {f.rights}
            </p>
            {/* English-only page, so it links straight to its canonical URL. */}
            <Link
              href={`/${DEFAULT_LOCALE}/developer`}
              lang="en"
              className="inline-flex min-h-11 items-center text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Find the developer
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
