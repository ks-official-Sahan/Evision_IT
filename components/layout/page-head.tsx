import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/seo/breadcrumbs";
import type { Locale } from "@/lib/config";

interface PageHeadProps {
  id: string;
  locale: Locale;
  crumbs: BreadcrumbItem[];
  title: string;
  lede?: ReactNode;
  /** Actions or meta under the lede (buttons, date and read time). */
  children?: ReactNode;
  /** Optional side panel; the head becomes two columns on wide screens. */
  aside?: ReactNode;
}

/** The one opening block every inner page shares: breadcrumbs, h1, lede. */
export function PageHead({ id, locale, crumbs, title, lede, children, aside }: PageHeadProps) {
  return (
    <section className="page-head" aria-labelledby={id} data-split={aside ? "" : undefined}>
      <div className="estate-wrap page-head__inner">
        <div className="page-head__main">
          <Breadcrumbs items={crumbs} locale={locale} />
          <h1 id={id} className="page-head__title">
            {title}
          </h1>
          {lede ? <p className="page-head__lede">{lede}</p> : null}
          {children ? <div className="page-head__extra">{children}</div> : null}
        </div>
        {aside ? <aside className="page-head__aside">{aside}</aside> : null}
      </div>
    </section>
  );
}
