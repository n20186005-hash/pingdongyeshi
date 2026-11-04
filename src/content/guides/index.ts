import type { Locale } from '../../data/site';
import type { GuideArticle } from '../types';
import { guidesZh } from '../guides.zh';
import { guidesEn } from '../guides.en';
import { foodZh } from './food.zh';
import { foodEn } from './food.en';
import { transportZh } from './transport.zh';
import { transportEn } from './transport.en';
import { nearbyZh } from './nearby.zh';
import { nearbyEn } from './nearby.en';
import { itinerariesZh } from './itineraries.zh';
import { itinerariesEn } from './itineraries.en';
import { visitZh } from './visit.zh';
import { visitEn } from './visit.en';

const registry: Record<Locale, GuideArticle[]> = {
  zh: [...guidesZh, ...foodZh, ...transportZh, ...nearbyZh, ...itinerariesZh, ...visitZh],
  en: [...guidesEn, ...foodEn, ...transportEn, ...nearbyEn, ...itinerariesEn, ...visitEn]
};

export function allGuides(locale: Locale): GuideArticle[] {
  return registry[locale];
}

export function hubGuides(locale: Locale): GuideArticle[] {
  return registry[locale].filter((guide) => guide.kind === 'hub');
}

export function articleGuides(locale: Locale): GuideArticle[] {
  return registry[locale].filter((guide) => guide.kind === 'article');
}

/** 取某個主題前綴下的所有子頁，例如 prefix 為 transport。 */
export function articleGuidesUnder(locale: Locale, prefix: string): GuideArticle[] {
  return articleGuides(locale).filter((guide) => guide.path.startsWith(`${prefix}/`));
}

export function getGuideByPath(locale: Locale, path: string): GuideArticle | undefined {
  return registry[locale].find((guide) => guide.path === path);
}

export function requireGuide(locale: Locale, path: string): GuideArticle {
  const guide = getGuideByPath(locale, path);
  if (!guide) throw new Error(`Unknown guide path: ${locale}/${path}`);
  return guide;
}
