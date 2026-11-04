import { SITE_URL, type Locale } from '../data/site';
import { localizedPath } from '../i18n';
import type { GuideArticle } from '../content/types';
import { articleGuidesUnder } from '../content/guides';
import { breadcrumbSchema, faqSchema } from './schema';

/** 產生 Astro getStaticPaths 所需的內容；路徑的第二段作為 slug 參數。 */
export function guideStaticPaths(locale: Locale, prefix: string) {
  return articleGuidesUnder(locale, prefix).map((guide) => ({
    params: { slug: guide.path.slice(prefix.length + 1) },
    props: { guide }
  }));
}

/** 依語系把站內相對連結轉成實際網址；支援 /#anchor 與外部連結。 */
export function guideHref(locale: Locale, href: string): string {
  if (/^https?:/.test(href)) return href;
  if (href.startsWith('/#')) return `${localizedPath(locale)}#${href.slice(2)}`;
  if (href.startsWith('#')) return href;
  return localizedPath(locale, href);
}

/** 子頁與主題總頁共用的結構化資料：BreadcrumbList 加 FAQPage。 */
export function guideJsonLd(locale: Locale, guide: GuideArticle) {
  const url = `${SITE_URL}${localizedPath(locale, guide.path)}`;
  const crumbs: { name: string; url: string }[] = [
    { name: locale === 'zh' ? '首頁' : 'Home', url: `${SITE_URL}${localizedPath(locale)}` }
  ];

  if (guide.hubHref && guide.hubLabel && !guide.hubHref.startsWith('/#')) {
    crumbs.push({ name: guide.hubLabel, url: `${SITE_URL}${localizedPath(locale, guide.hubHref)}` });
  }

  crumbs.push({ name: guide.breadcrumb, url });

  return [breadcrumbSchema(crumbs), faqSchema(guide.faqs)];
}
