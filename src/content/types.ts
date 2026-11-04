export type Photo = { src: string; alt: string; caption: string };
export type Food = { name: string; tag: string; text: string; hint: string };
export type Sight = { name: string; type: string; text: string; source?: string };
export type Faq = { q: string; a: string };
export type Step = { title: string; text: string };
export type Card = { eyebrow: string; title: string; text: string };
export type TransportCard = { icon: string; title: string; text: string };
export type KeyValue = { label: string; value: string };
export type GuideLink = { href: string; title: string; text: string };

export type GuideSection = {
  heading: string;
  /** 純項目清單的段落可省略。 */
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
};

export type GuideSource = { label: string; href: string; note?: string };

/** 中樞頁列出的子頁卡片。 */
export type GuideChild = { href: string; tag: string; title: string; text: string };

export type GuideArticle = {
  /** 在單一語系內唯一，用於查詢。 */
  slug: string;
  /** 不含語系前綴的網址路徑，例如 food 或 food/pingtung-meatballs。 */
  path: string;
  kind: 'hub' | 'article';
  title: string;
  description: string;
  breadcrumb: string;
  kicker: string;
  h1: string;
  lead: string;
  sections: GuideSection[];
  tips: { title: string; text: string }[];
  faqs: Faq[];
  related: { href: string; label: string; note: string }[];
  sources?: GuideSource[];
  children?: GuideChild[];
  /** 所屬主題總頁；指向首頁區塊時以 # 開頭。 */
  hubHref?: string;
  hubLabel?: string;
  bodyNote: string;
};

export type GuideContent = {
  metaTitle: string;
  metaDescription: string;
  hero: {
    badges: string[];
    kicker: string;
    titleTop: string;
    titleAccent: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    facts: string[];
  };
  ticket: {
    eyebrow: string;
    title: string;
    free: string;
    rows: KeyValue[];
    note: string;
  };
  introCards: Card[];
  eat: {
    kicker: string;
    titleLines: string[];
    lead: string;
    foods: Food[];
    moreLabel: string;
  };
  photos: { kicker: string; title: string; note: string; items: Photo[] };
  plan: {
    kicker: string;
    title: string;
    steps: Step[];
    practical: Card[];
  };
  transport: {
    kicker: string;
    titleLines: string[];
    cards: TransportCard[];
    parkingTitle: string;
    parkingText: string;
    parkingNote: string;
    moreLabel: string;
  };
  nearby: {
    kicker: string;
    title: string;
    sights: Sight[];
    extraTitle: string;
    extras: Card[];
  };
  guides: { kicker: string; title: string; text: string };
  map: { kicker: string; title: string; openLabel: string };
  faq: {
    kicker: string;
    titleLines: string[];
    note: string;
    items: Faq[];
  };
  sources: {
    title: string;
    text: string;
    links: { label: string; href: string }[];
  };
};
