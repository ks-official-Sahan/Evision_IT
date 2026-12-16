import type { Metadata } from "next";
import { type Locale, siteConfig, SUPPORTED_LOCALES } from "@/lib/config";
import { getValidLocale, getDictionary } from "@/lib/i18n/get-dict";
import { JsonLd } from "@/components/seo/json-ld";
import { collectionPageSchema, breadcrumbSchema } from "@/lib/json-ld";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { PageHead } from "@/components/layout/page-head";
import { CloseSection } from "@/components/home/home-sections";
import type { HomeCopy } from "@/lib/i18n/home-copy";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const dict = await getDictionary(locale);
  const blogDict = dict?.blog || {};

  const title = blogDict.title || "Blog";
  const description =
    blogDict.subheadline ||
    "Stay updated with our latest articles on digital transformation, IT strategy, and industry trends.";

  return {
    title,
    description,
    keywords: [
      "tech blog",
      "digital transformation",
      "IT strategy",
      "web development",
      "cybersecurity",
      "cloud computing",
      "business technology",
      "Sri Lanka IT",
    ],
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/${locale}/blog`,
      type: "website",
      siteName: siteConfig.name,
      images: [
        {
          url: `${siteConfig.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} Blog`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
    alternates: {
      canonical: `${siteConfig.url}/${locale}/blog`,
      languages: SUPPORTED_LOCALES.reduce(
        (acc, l) => ({
          ...acc,
          [l]: `${siteConfig.url}/${l}/blog`,
        }),
        {},
      ),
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

export default async function BlogPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = getValidLocale(lang) as Locale;
  const dict = await getDictionary(locale);
  const blogDict = dict?.blog || {};
  const title = blogDict.headline || blogDict.title || "Blog";
  const posts = [...blogPosts].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });

  return (
    <>
      <JsonLd
        data={collectionPageSchema(
          blogDict.title || "Blog",
          blogDict.subheadline || "Plain guides on websites, cloud and security",
          posts.map((post) => ({
            name: post.title,
            url: `${siteConfig.url}/en/blog/${post.slug}`,
          })),
          locale,
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${siteConfig.url}/${locale}` },
          { name: "Blog", url: `${siteConfig.url}/${locale}/blog` },
        ])}
      />

      <PageHead
        id="blog-title"
        locale={locale}
        crumbs={[{ label: blogDict.title || "Blog", href: `/${locale}/blog` }]}
        title={title}
        lede={blogDict.subheadline}
      />

      <section className="estate-section" aria-labelledby="blog-title">
        <div className="estate-wrap">
          <div className="rows">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/${locale}/blog/${post.slug}`}
                className="row"
                lang="en"
              >
                <h2 className="row__name">{post.title}</h2>
                <p className="row__body">{post.excerpt}</p>
                <p className="row__meta">
                  {post.category} ·{" "}
                  <time dateTime={post.publishedAt}>
                    {date.format(new Date(post.publishedAt))}
                  </time>{" "}
                  · {post.readingTime} {blogDict.readingTime || "min read"}
                </p>
                <span className="row__go" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CloseSection copy={dict.home as HomeCopy} locale={locale} />
    </>
  );
}
