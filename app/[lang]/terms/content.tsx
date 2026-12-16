
import { siteConfig, type Locale } from "@/lib/config";
import { PageHead } from "@/components/layout/page-head";

interface TermsContentProps {
  locale: Locale;
  dict: any; // eslint-disable-line @typescript-eslint/no-explicit-any
}

export default function TermsContent({ locale, dict }: TermsContentProps) {
  const lastUpdated = "16 December 2026";

  const tocItems = [
    { id: "acceptance", title: dict.terms.acceptance, level: 1 },
    { id: "acceptable-use", title: dict.terms.acceptanceUse, level: 1 },
    {
      id: "intellectual-property",
      title: dict.terms.intellectualProperty,
      level: 1,
    },
    { id: "limitation", title: dict.terms.limitation, level: 1 },
    { id: "prohibited-activities", title: "Prohibited Activities", level: 1 },
    { id: "governing-law", title: "Governing Law", level: 1 },
    { id: "changes", title: dict.terms.changes, level: 1 },
    { id: "contact", title: dict.terms.contact, level: 1 },
  ];

  const sections = [
    {
      id: "acceptance",
      title: dict.terms.acceptance,
      content: (
        <>
          <p>
            By accessing and using this website or any of Evision IT&apos;s
            services, you accept and agree to be bound by the terms and
            provisions of this agreement. If you do not agree to abide by these
            terms, please do not use this website.
          </p>
          <p>
            These Terms of Service apply to all visitors, users, and others who
            access or use our services, including without limitation browsers,
            vendors, customers, merchants, and contributors of content.
          </p>
        </>
      ),
    },
    {
      id: "acceptable-use",
      title: dict.terms.acceptanceUse,
      content: (
        <>
          <p>
            You agree to use this website and our services only for lawful
            purposes and in a way that does not infringe upon the rights of
            others or restrict their use and enjoyment.
          </p>
          <p>
            <strong>Acceptable uses include:</strong>
          </p>
          <ul>
            <li>Browsing and researching our services and offerings</li>
            <li>Contacting us for legitimate business inquiries</li>
            <li>Using our services as intended and as described</li>
            <li>Sharing our content with proper attribution</li>
          </ul>
          <p>
            Any use of our website or services that violates our policies,
            applicable laws, or ethical standards may result in termination of
            access and potential legal action.
          </p>
        </>
      ),
    },
    {
      id: "intellectual-property",
      title: dict.terms.intellectualProperty,
      content: (
        <>
          <p>
            All content on this website, including but not limited to text,
            graphics, logos, images, audio clips, video clips, digital
            downloads, data compilations, and software, is the property of
            Evision IT or its content suppliers and is protected by
            international copyright and trademark laws.
          </p>
          <p>
            <strong>You may not:</strong>
          </p>
          <ul>
            <li>
              Reproduce, duplicate, copy, sell, resell, or exploit any portion
              of our content without express written permission
            </li>
            <li>Modify or create derivative works based on our materials</li>
            <li>
              Use our trademarks, logos, or branding without authorization
            </li>
            <li>
              Remove any copyright or other proprietary notices from our
              materials
            </li>
          </ul>
          <p>
            Evision IT and the Evision IT logo are registered trademarks. All
            other trademarks appearing on this website are the property of their
            respective owners.
          </p>
        </>
      ),
    },
    {
      id: "limitation",
      title: dict.terms.limitation,
      content: (
        <>
          <p>
            In no event shall Evision IT, its directors, employees, partners,
            agents, suppliers, or affiliates be liable for any indirect,
            incidental, special, consequential, or punitive damages, including
            without limitation:
          </p>
          <ul>
            <li>
              Loss of profits, data, use, goodwill, or other intangible losses
            </li>
            <li>
              Damages arising from the use or inability to use our services
            </li>
            <li>
              Damages arising from unauthorized access to or alteration of your
              transmissions or data
            </li>
            <li>Damages arising from any third-party content or conduct</li>
          </ul>
          <p>
            The foregoing limitation of liability shall apply to the fullest
            extent permitted by law in the applicable jurisdiction. Some
            jurisdictions do not allow the exclusion of certain warranties or
            the limitation of liability for incidental or consequential damages,
            so some of the above limitations may not apply to you.
          </p>
        </>
      ),
    },
    {
      id: "prohibited-activities",
      title: "Prohibited Activities",
      content: (
        <>
          <p>
            The following activities are strictly prohibited when using our
            website or services:
          </p>
          <ul>
            <li>
              Attempting to gain unauthorized access to our systems, networks,
              or data
            </li>
            <li>Introducing viruses, malware, or other malicious code</li>
            <li>
              Interfering with or disrupting the integrity or performance of our
              services
            </li>
            <li>
              Using automated systems (bots, scrapers) without authorization
            </li>
            <li>Impersonating another person or entity</li>
            <li>Using our services for illegal activities or purposes</li>
            <li>
              Harassing, threatening, or defaming others through our platforms
            </li>
            <li>
              Violating any applicable local, national, or international law
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "governing-law",
      title: "Governing Law",
      content: (
        <>
          <p>
            These Terms of Service and any separate agreements whereby we
            provide you services shall be governed by and construed in
            accordance with the laws of Sri Lanka.
          </p>
          <p>
            Any disputes arising from these terms or your use of our services
            shall be subject to the exclusive jurisdiction of the courts of Sri
            Lanka. You agree to submit to the personal jurisdiction of such
            courts.
          </p>
          <p>
            If any provision of these terms is found to be unenforceable or
            invalid, that provision shall be limited or eliminated to the
            minimum extent necessary so that these terms shall otherwise remain
            in full force and effect.
          </p>
        </>
      ),
    },
    {
      id: "changes",
      title: dict.terms.changes,
      content: (
        <>
          <p>
            Evision IT reserves the right to update, change, or replace any part
            of these Terms of Service at any time by posting updates or changes
            to our website. It is your responsibility to check our website
            periodically for changes.
          </p>
          <p>
            <strong>When we make changes:</strong>
          </p>
          <ul>
            <li>
              We will update the &quot;Last Updated&quot; date at the top of
              this page
            </li>
            <li>Significant changes will be announced via our website</li>
            <li>
              Your continued use of our services after any changes constitutes
              acceptance of those changes
            </li>
          </ul>
          <p>
            We encourage you to review these terms regularly to stay informed
            about updates.
          </p>
        </>
      ),
    },
    {
      id: "contact",
      title: dict.terms.contact,
      content: (
        <>
          <p>
            For questions, concerns, or clarifications about these Terms of
            Service, please contact us:
          </p>
          <ul>
            <li>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
            </li>
            <li>
              <strong>Address:</strong> Evision IT, Nugegoda, Sri Lanka
            </li>
            <li>
              <strong>Phone:</strong> <span dir="ltr">{siteConfig.contact.phoneDisplay}</span>
            </li>
          </ul>
          <p>
            We will make every effort to respond to your inquiry within 5
            business days.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHead
        id="terms-title"
        locale={locale}
        crumbs={[{ label: dict.terms.title, href: `/${locale}/terms` }]}
        title={dict.terms.title}
        lede="Please read these terms before using our website or services. By using them, you agree to these terms."
      >
        <p className="post-meta">
          {dict.terms.lastUpdated}: {lastUpdated}
        </p>
      </PageHead>

      <section className="estate-section" aria-label={dict.terms.title}>
        <div className="estate-wrap article-layout">
          <article className="article-body" lang="en" dir="ltr">
            {sections.map((s) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>{s.title}</h2>
                {s.content}
              </section>
            ))}
          </article>
          <nav className="toc" aria-label="On this page">
            <p className="toc__title">On this page</p>
            <ol>
              {tocItems.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>
    </>
  );
}
