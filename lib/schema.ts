/**
 * Schema.org JSON-LD builders.
 *
 * Every claim here must be verifiable on the live site. Notably absent:
 * AggregateRating. The homepage shows testimonials and a speech counter, but
 * there is no verified rating dataset behind them, and inventing one is both a
 * structured-data policy violation and a manual-action risk. Add it only when
 * real, auditable review data exists.
 *
 * Also absent: Organization.sameAs. There is no confirmed profile URL for the
 * brand anywhere in this repo, and a sameAs pointing at a profile we cannot
 * verify is an entity-resolution error rather than a signal. Add it the moment
 * a real profile URL exists.
 *
 * The nodes here are meant to form one connected graph, not a pile of islands:
 * every page emits a WebPage node whose @id the Article, HowTo and
 * BreadcrumbList nodes on that page point back at, and that WebPage is
 * isPartOf the single WebSite node emitted from the root layout.
 */

export const SITE_URL = 'https://www.bestmanspeechai.com'
export const SITE_NAME = 'Best Man Speech AI'
export const SITE_DESCRIPTION =
  'Craft an unforgettable best man speech in minutes. Answer a few questions and let our AI turn your stories into a speech worth applauding.'
export const CONTACT_EMAIL = 'help@bestmanspeechai.com'

const LOGO_URL = `${SITE_URL}/opengraph-image`

/** Every Open Graph card is rendered at this size — see lib/og-card.ts. */
const OG_WIDTH = 1200
const OG_HEIGHT = 630

/** Stable @id so other nodes can reference the organisation as an entity. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const WEBAPP_ID = `${SITE_URL}/#webapp`

/**
 * The one place the term "best man speech" is defined, so every guide can
 * declare what it is `about` by reference instead of restating it. The
 * definition below is the front-loaded answer visible on that page — keep the
 * two in step.
 */
export const BEST_MAN_SPEECH_TERM_ID = `${SITE_URL}/how-to-write-a-speech#definition`

/**
 * Joins a route path onto the site origin, collapsing the double slash you
 * would otherwise get for the home route (`abs('/')` and `abs('//x')`).
 */
function abs(path: string): string {
  const normalized = `/${path}`.replace(/\/{2,}/g, '/')
  return `${SITE_URL}${normalized}`
}

/** @id of the WebPage node for a route. */
export function webPageId(path: string): string {
  return `${abs(path)}#webpage`
}

/** @id of the BreadcrumbList node for a route. */
export function breadcrumbId(path: string): string {
  return `${abs(path)}#breadcrumb`
}

/** @id of the Article node for a route. */
export function articleId(path: string): string {
  return `${abs(path)}#article`
}

/** @id of the HowTo node for a route. */
export function howToId(path: string): string {
  return `${abs(path)}#howto`
}

/** @id of the FAQPage node for a route. */
export function faqId(path: string): string {
  return `${abs(path)}#faq`
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    // Mirrors manifest.ts short_name and the wordmark on every OG card, so an
    // agent that meets "BestManSpeechAI" resolves it to the same entity.
    alternateName: 'BestManSpeechAI',
    url: SITE_URL,
    logo: LOGO_URL,
    description: SITE_DESCRIPTION,
    email: CONTACT_EMAIL,
    // Backed by the published guides — not a claim of expertise beyond what
    // the site actually covers.
    knowsAbout: [
      'Best man speeches',
      'Wedding speeches',
      'Wedding toasts',
      'Bachelor party speeches',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: CONTACT_EMAIL,
      contactType: 'customer support',
      availableLanguage: 'English',
    },
  }
}

export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-US',
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/**
 * The speech generator itself. Price is genuinely $0 — the homepage pricing
 * tier shows "Now Free!" with $4.99 struck through.
 */
export function softwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': WEBAPP_ID,
    name: 'Best Man Speech Generator',
    // Points at the generator landing page, not /creator. One entity, one
    // canonical URL — every page that emits this node must agree, so change
    // it here rather than per-page.
    url: `${SITE_URL}/best-man-speech-generator`,
    description:
      'Answer 7 quick questions and get a personalized best man speech in under 5 minutes. Free, no signup required.',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    inLanguage: 'en-US',
    publisher: { '@id': ORGANIZATION_ID },
    // Stated twice on purpose: `offers.price` is what Google reads,
    // `isAccessibleForFree` is the plain boolean an answer engine can lift.
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    featureList: [
      'Personalized speech generated from your own stories',
      'PDF download',
      'Ready in under a minute',
      'No signup required',
    ],
  }
}

export type HowToStepInput = {
  title: string
  description: string
}

export function howToSchema({
  name,
  description,
  path,
  steps,
  totalTime,
  aboutId = BEST_MAN_SPEECH_TERM_ID,
}: {
  name: string
  description: string
  path: string
  steps: HowToStepInput[]
  /** ISO 8601 duration, e.g. "PT30M". */
  totalTime?: string
  /** @id of the DefinedTerm this describes. Defaults to the best man speech. */
  aboutId?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': howToId(path),
    name,
    description,
    inLanguage: 'en-US',
    ...(totalTime ? { totalTime } : {}),
    mainEntityOfPage: { '@id': webPageId(path) },
    about: { '@id': aboutId },
    publisher: { '@id': ORGANIZATION_ID },
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.title,
      text: s.description,
      url: `${abs(path)}#step-${i + 1}`,
    })),
  }
}

export function articleSchema({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  aboutId = BEST_MAN_SPEECH_TERM_ID,
}: {
  headline: string
  description: string
  path: string
  datePublished: string
  dateModified?: string
  /** @id of the DefinedTerm this article is about. */
  aboutId?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': articleId(path),
    headline,
    description,
    inLanguage: 'en-US',
    // Both point at the WebPage node rather than at the bare URL, so the
    // Article, the page and the site resolve to one connected graph.
    isPartOf: { '@id': webPageId(path) },
    mainEntityOfPage: { '@id': webPageId(path) },
    about: { '@id': aboutId },
    image: abs(`${path}/opengraph-image`),
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: { '@id': ORGANIZATION_ID },
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/**
 * The @id is derived from the last crumb, which is always the current page, so
 * the WebPage node for that route can reference this list without the call
 * site having to repeat its own path.
 */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const current = items[items.length - 1]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    ...(current ? { '@id': breadcrumbId(current.path) } : {}),
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export type FaqInput = {
  question: string
  answer: string
}

export function faqSchema(items: FaqInput[], path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': faqId(path),
    url: abs(path),
    inLanguage: 'en-US',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

/**
 * WebPage node for a route: the hub every other node on the page points at.
 *
 * `dates` are looked up from lib/content-dates.ts by the caller rather than
 * here, so this module stays a pure builder with no content imports.
 */
export function webPageSchema({
  path,
  name,
  description,
  imagePath,
  hasBreadcrumb = true,
  datePublished,
  dateModified,
  aboutId,
  mainEntityId,
  partIds = [],
}: {
  path: string
  /** Should match the page's <title> intent, not necessarily the h1. */
  name: string
  description: string
  /** Route that serves this page's OG card. Defaults to `<path>/opengraph-image`. */
  imagePath?: string
  /** Set false on routes that emit no BreadcrumbList. */
  hasBreadcrumb?: boolean
  datePublished?: string
  dateModified?: string
  /** @id of the DefinedTerm or entity the page is about. */
  aboutId?: string
  /** @id of the node that is the page's primary subject, e.g. the WebApplication. */
  mainEntityId?: string
  /** @ids of nodes on the page — Article, HowTo, FAQPage — worth linking. */
  partIds?: string[]
}) {
  const url = abs(path)
  const image = abs(imagePath ?? `${path}/opengraph-image`)

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': webPageId(path),
    url,
    name,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': WEBSITE_ID },
    ...(hasBreadcrumb ? { breadcrumb: { '@id': breadcrumbId(path) } } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...((dateModified ?? datePublished) ? { dateModified: dateModified ?? datePublished } : {}),
    ...(aboutId ? { about: { '@id': aboutId } } : {}),
    ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
    ...(partIds.length ? { hasPart: partIds.map((id) => ({ '@id': id })) } : {}),
    primaryImageOfPage: {
      '@type': 'ImageObject',
      '@id': `${image}#primaryimage`,
      url: image,
      contentUrl: image,
      width: OG_WIDTH,
      height: OG_HEIGHT,
    },
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/**
 * The site's glossary. Each term is defined in visible copy on the page its
 * `url` points at — do not add a term without a definition a reader can see,
 * because an unverifiable definition is the same failure mode as a fake rating.
 */
export const GLOSSARY_ID = `${SITE_URL}/#glossary`

export type GlossaryTerm = {
  id: string
  name: string
  description: string
  url: string
}

export const BEST_MAN_SPEECH_TERM: GlossaryTerm = {
  id: BEST_MAN_SPEECH_TERM_ID,
  name: 'Best man speech',
  description:
    'A short toast, traditionally given at the wedding reception, in which the groom’s closest friend or brother introduces himself, tells one or two stories about the groom, acknowledges the couple, and raises a glass to their marriage. A good one runs three to five minutes — roughly 500 to 750 spoken words at about 130 words per spoken minute — and always closes on a toast.',
  url: `${SITE_URL}/how-to-write-a-speech`,
}

export const BACHELOR_PARTY_SPEECH_TERM: GlossaryTerm = {
  id: `${SITE_URL}/bachelor-party-speech#definition`,
  name: 'Bachelor party speech',
  description:
    'A short toast given to the groom and his friends before the wedding, usually over dinner early in the evening. It runs one to two minutes — far shorter than the wedding speech — and follows one angle, one funny story, a beat of sincerity, then the toast.',
  url: `${SITE_URL}/bachelor-party-speech`,
}

export const BACHELOR_PARTY_SPEECH_TERM_ID = BACHELOR_PARTY_SPEECH_TERM.id

export function definedTermSchema(term: GlossaryTerm) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': term.id,
    name: term.name,
    description: term.description,
    url: term.url,
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      '@id': GLOSSARY_ID,
      name: 'Best Man Speech AI glossary',
      url: SITE_URL,
    },
  }
}
