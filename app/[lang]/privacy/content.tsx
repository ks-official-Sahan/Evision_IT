
import { siteConfig, type Locale } from "@/lib/config";
import { PageHead } from "@/components/layout/page-head";

interface PrivacyContentProps {
  locale: Locale;
  dict: any; // eslint-disable-line @typescript-eslint/no-explicit-any
}

export default function PrivacyContent({ locale, dict }: PrivacyContentProps) {
  const lastUpdated = "16 December 2026";

  const tocItems = [
    { id: "introduction", title: dict.privacy.introTitle, level: 1 },
    { id: "data-collection", title: dict.privacy.dataCollection, level: 1 },
    { id: "data-use", title: dict.privacy.dataUse, level: 1 },
    { id: "data-protection", title: dict.privacy.dataProtection, level: 1 },
    { id: "your-rights", title: dict.privacy.yourRights, level: 1 },
    { id: "cookies", title: "Cookie Policy", level: 1 },
    { id: "updates", title: "Policy Updates", level: 1 },
    { id: "contact", title: dict.privacy.contact, level: 1 },
  ];

  const sections = [
    {
      id: "introduction",
      title: dict.privacy.introTitle,
      content: (
        <>
          <p>
            At Evision IT, we respect your privacy and are committed to
            protecting your personal data. This Privacy Policy explains how we
            collect, use, store, and protect your information when you use our
            website, services, or interact with us.
          </p>
          <p>
            This policy applies to all personal data processed by Evision IT,
            whether collected online, offline, or through our business
            operations. By using our services, you agree to the collection and
            use of information in accordance with this policy.
          </p>
        </>
      ),
    },
    {
      id: "data-collection",
      title: dict.privacy.dataCollection,
      content: (
        <>
          <p>We collect information you provide directly, such as when you:</p>
          <ul>
            <li>Contact us through our website forms or email</li>
            <li>Request a quote or consultation</li>
            <li>Engage with our services or support team</li>
          </ul>
          <p>
            <strong>Types of data collected include:</strong>
          </p>
          <ul>
            <li>Name and contact information (email, phone number, address)</li>
            <li>Business information (company name, job title)</li>
            <li>
              Technical data (IP address, browser type, device information)
            </li>
            <li>Usage data (pages visited, time spent, interactions)</li>
          </ul>
        </>
      ),
    },
    {
      id: "data-use",
      title: dict.privacy.dataUse,
      content: (
        <>
          <p>We use your information to:</p>
          <ul>
            <li>Provide, maintain, and improve our services</li>
            <li>Respond to your inquiries and support requests</li>
            <li>Analyze website usage to enhance user experience</li>
            <li>Comply with legal obligations and protect our rights</li>
            <li>Process payments and manage our business relationship</li>
          </ul>
        </>
      ),
    },
    {
      id: "data-protection",
      title: dict.privacy.dataProtection,
      content: (
        <>
          <p>
            We implement industry-standard security measures to protect your
            data from unauthorized access, alteration, disclosure, or
            destruction. These measures include:
          </p>
          <ul>
            <li>SSL/TLS encryption for all data in transit</li>
            <li>Secure data storage with access controls</li>
            <li>Regular security audits and vulnerability assessments</li>
            <li>Employee training on data protection best practices</li>
            <li>Incident response procedures for potential breaches</li>
          </ul>
          <p>
            While we strive to protect your personal information, no method of
            transmission over the Internet is 100% secure. We cannot guarantee
            absolute security but are committed to maintaining strong
            protections.
          </p>
        </>
      ),
    },
    {
      id: "your-rights",
      title: dict.privacy.yourRights,
      content: (
        <>
          <p>You have the following rights regarding your personal data:</p>
          <ul>
            <li>
              <strong>Right to Access:</strong> Request a copy of your personal
              data we hold
            </li>
            <li>
              <strong>Right to Rectification:</strong> Request correction of
              inaccurate or incomplete data
            </li>
            <li>
              <strong>Right to Erasure:</strong> Request deletion of your
              personal data where applicable
            </li>
            <li>
              <strong>Right to Restrict Processing:</strong> Request limitation
              of how we use your data
            </li>
            <li>
              <strong>Right to Data Portability:</strong> Receive your data in a
              structured, machine-readable format
            </li>
            <li>
              <strong>Right to Object:</strong> Object to processing based on
              legitimate interests or direct marketing
            </li>
          </ul>
          <p>
            To exercise any of these rights, please contact us at{" "}
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
          </p>
        </>
      ),
    },
    {
      id: "cookies",
      title: "Cookie Policy",
      content: (
        <>
          <p>
            We use cookies and similar tracking technologies to enhance your
            experience on our website. Cookies are small data files stored on
            your device that help us:
          </p>
          <ul>
            <li>Remember your preferences and settings</li>
            <li>Analyze website traffic and usage patterns</li>
            <li>Deliver personalized content and advertisements</li>
            <li>Improve website functionality and performance</li>
          </ul>
          <p>
            <strong>Types of cookies we use:</strong>
          </p>
          <ul>
            <li>
              <strong>Essential cookies:</strong> Required for basic website
              functionality
            </li>
            <li>
              <strong>Analytics cookies:</strong> Help us understand how
              visitors interact with our site
            </li>
            <li>
              <strong>Marketing cookies:</strong> Used to deliver relevant
              advertisements
            </li>
          </ul>
          <p>
            You can control cookies through your browser settings. However,
            disabling certain cookies may affect website functionality.
          </p>
        </>
      ),
    },
    {
      id: "updates",
      title: "Policy Updates",
      content: (
        <>
          <p>
            We may update this Privacy Policy from time to time to reflect
            changes in our practices, legal requirements, or for other
            operational reasons. When we make significant changes, we will:
          </p>
          <ul>
            <li>
              Post the updated policy on this page with a new effective date
            </li>
            <li>Notify you via email if you are a registered user</li>
            <li>Display a prominent notice on our website</li>
          </ul>
          <p>
            We encourage you to review this policy periodically to stay informed
            about how we protect your information.
          </p>
        </>
      ),
    },
    {
      id: "contact",
      title: dict.privacy.contact,
      content: (
        <>
          <p>
            For privacy-related inquiries, data requests, or concerns about this
            policy, please contact us:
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
            We will respond to your request within 30 days in accordance with
            applicable data protection laws.
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHead
        id="privacy-title"
        locale={locale}
        crumbs={[{ label: dict.privacy.title, href: `/${locale}/privacy` }]}
        title={dict.privacy.title}
        lede="This policy describes how Evision IT collects, uses, and protects your personal information."
      >
        <p className="post-meta">
          {dict.privacy.lastUpdated}: {lastUpdated}
        </p>
      </PageHead>

      <section className="estate-section" aria-label={dict.privacy.title}>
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
