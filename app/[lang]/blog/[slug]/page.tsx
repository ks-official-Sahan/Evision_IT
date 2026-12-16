import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { type Locale, siteConfig } from "@/lib/config";
import { getValidLocale } from "@/lib/i18n/get-dict";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema, breadcrumbSchema } from "@/lib/json-ld";
import { blogPosts, getRelatedBlogPosts } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import { Markdown, headings } from "@/lib/markdown";
import { getDictionary } from "@/lib/i18n/get-dict";
import { PageHead } from "@/components/layout/page-head";
import { CloseSection } from "@/components/home/home-sections";
import type { HomeCopy } from "@/lib/i18n/home-copy";

interface BlogPageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.flatMap((post) => [
    { lang: "en", slug: post.slug },
    { lang: "si", slug: post.slug },
    { lang: "ta", slug: post.slug },
    { lang: "ar", slug: post.slug },
  ]);
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug, lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  const url = `${siteConfig.url}/${locale}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description ?? post.excerpt,
    keywords: [post.category, ...(post.tags || []), "blog", "article"],
    openGraph: {
      title: `${post.title} | ${siteConfig.name}`,
      description: post.excerpt,
      url,
      siteName: siteConfig.name,
      type: "article",
      publishedTime: new Date(post.publishedAt).toISOString(),
      modifiedTime: post.updatedAt
        ? new Date(post.updatedAt).toISOString()
        : undefined,
      authors: [post.author.name],
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale:
        locale === "ar"
          ? "ar_AE"
          : locale === "si"
            ? "si_LK"
            : locale === "ta"
              ? "ta_LK"
              : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
    // Articles are English-only: every locale path points at the /en copy.
    alternates: {
      canonical: `${siteConfig.url}/en/blog/${post.slug}`,
      languages: {
        en: `${siteConfig.url}/en/blog/${post.slug}`,
        "x-default": `${siteConfig.url}/en/blog/${post.slug}`,
      },
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug, lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const dict = await getDictionary(locale);
  const blogDict = dict?.blog || {};
  const relatedPosts = getRelatedBlogPosts(slug, 3);
  const toc = headings(post.content);
  const published = new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(
    new Date(post.publishedAt),
  );

  return (
    <>
      <JsonLd data={articleSchema(post, locale)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${siteConfig.url}/${locale}` },
          { name: "Blog", url: `${siteConfig.url}/${locale}/blog` },
          { name: post.title, url: `${siteConfig.url}/en/blog/${slug}` },
        ])}
      />

      <div lang="en" dir="ltr">
        <PageHead
          id="post-title"
          locale={locale}
          crumbs={[
            { label: blogDict.title || "Blog", href: `/${locale}/blog` },
            { label: post.title, href: `/${locale}/blog/${slug}` },
          ]}
          title={post.title}
          lede={post.excerpt}
        >
          <p className="post-meta">
            {post.category} · {post.author.name} ·{" "}
            <time dateTime={post.publishedAt}>{published}</time> ·{" "}
            {post.readingTime} min read
          </p>
        </PageHead>

        <section className="estate-section" aria-label="Article">
          <div className="estate-wrap article-layout">
            <article className="article-body">
              <Markdown source={post.content} />
              <p className="article-end">
                Written by the {post.author.name} team in Nugegoda, Sri Lanka.
                Questions about your own setup?{" "}
                <Link href={`/${locale}/contact`}>Ask us directly</Link>.
              </p>
            </article>
            {toc.length > 2 ? (
              <nav className="toc" aria-label="On this page">
                <p className="toc__title">On this page</p>
                <ol>
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
          </div>
        </section>

        {relatedPosts.length > 0 ? (
          <section
            className="estate-section estate-section--field"
            aria-labelledby="related-title"
          >
            <div className="estate-wrap">
              <div className="estate-head">
                <h2 id="related-title">
                  {blogDict.relatedPosts || "Related articles"}
                </h2>
              </div>
              <div className="rows">
                {relatedPosts.map((r) => (
                  <Link key={r.slug} href={`/${locale}/blog/${r.slug}`} className="row">
                    <h3 className="row__name">{r.title}</h3>
                    <p className="row__body">{r.excerpt}</p>
                    <span className="row__go" aria-hidden="true">
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </div>

      <CloseSection copy={dict.home as HomeCopy} locale={locale} />
    </>
  );
}
