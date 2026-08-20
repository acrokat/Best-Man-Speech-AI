import { describe, expect, test } from 'vitest'

import {
  articleSchema,
  breadcrumbSchema,
  definedTermSchema,
  faqSchema,
  howToSchema,
  organizationSchema,
  softwareApplicationSchema,
  webPageSchema,
  webSiteSchema,
  BEST_MAN_SPEECH_TERM,
  BACHELOR_PARTY_SPEECH_TERM,
  ORGANIZATION_ID,
  SITE_URL,
  WEBAPP_ID,
  WEBSITE_ID,
  breadcrumbId,
  webPageId,
} from './schema'
import { guidePageSchema, homePageSchema, legalPageSchema } from './page-schema'
import { contentDates } from './content-dates'

/** Every URL-ish string anywhere in a node, for origin and double-slash checks. */
function urls(node: unknown): string[] {
  const found: string[] = []
  const walk = (value: unknown) => {
    if (typeof value === 'string') {
      if (value.startsWith('http')) found.push(value)
      return
    }
    if (Array.isArray(value)) return value.forEach(walk)
    if (value && typeof value === 'object') return Object.values(value).forEach(walk)
  }
  walk(node)
  return found
}

const ALL_BUILDERS = [
  organizationSchema(),
  webSiteSchema(),
  softwareApplicationSchema(),
  homePageSchema(),
  guidePageSchema({ path: '/tips', name: 'Tips', description: 'Tips.', hasHowTo: false }),
  legalPageSchema({ path: '/privacy', name: 'Privacy Policy', description: 'Privacy.' }),
  definedTermSchema(BEST_MAN_SPEECH_TERM),
  breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Tips', path: '/tips' },
  ]),
  faqSchema([{ question: 'Q?', answer: 'A.' }], '/tips'),
  howToSchema({
    name: 'How to',
    description: 'How to.',
    path: '/how-to-write-a-speech',
    steps: [{ title: 'One', description: 'Do the thing.' }],
  }),
  articleSchema({
    headline: 'Headline',
    description: 'Description.',
    path: '/tips',
    datePublished: '2025-06-23',
  }),
]

describe('JSON-LD builders', () => {
  test('every node is serializable and declares a @context and @type', () => {
    for (const node of ALL_BUILDERS) {
      expect(() => JSON.parse(JSON.stringify(node))).not.toThrow()
      expect(node['@context']).toBe('https://schema.org')
      expect(typeof node['@type']).toBe('string')
    }
  })

  test('every absolute URL is on the canonical www origin, with no double slash', () => {
    for (const node of ALL_BUILDERS) {
      for (const url of urls(node)) {
        // schema.org vocabulary URLs are the one legitimate exception.
        if (url.startsWith('https://schema.org')) continue
        expect(url === SITE_URL || url.startsWith(`${SITE_URL}/`), `${url} is off-origin`).toBe(
          true
        )
        expect(url.slice('https://'.length)).not.toContain('//')
      }
    }
  })

  test('no node invents an AggregateRating or a review count', () => {
    // There is no auditable review data behind the testimonials, so asserting
    // a rating would be a structured-data violation, not an oversight.
    const serialized = JSON.stringify(ALL_BUILDERS)
    expect(serialized).not.toContain('AggregateRating')
    expect(serialized).not.toContain('ratingValue')
    expect(serialized).not.toContain('reviewCount')
  })

  test('Organization asserts no sameAs it cannot back', () => {
    expect(organizationSchema()).not.toHaveProperty('sameAs')
  })
})

describe('graph connectivity', () => {
  const path = '/best-man-speech-for-brother'

  test('WebPage is part of the WebSite and points at its own breadcrumb', () => {
    const page = guidePageSchema({ path, name: 'Brother', description: 'Brother guide.' })
    expect(page['@id']).toBe(webPageId(path))
    expect(page.isPartOf).toEqual({ '@id': WEBSITE_ID })
    expect(page.breadcrumb).toEqual({ '@id': breadcrumbId(path) })
    expect(page.publisher).toEqual({ '@id': ORGANIZATION_ID })
  })

  test('WebPage hasPart lists exactly the nodes the guide page emits', () => {
    const withHowTo = guidePageSchema({ path, name: 'Brother', description: 'Brother guide.' })
    expect(withHowTo.hasPart).toEqual([
      { '@id': `${SITE_URL}${path}#article` },
      { '@id': `${SITE_URL}${path}#howto` },
      { '@id': `${SITE_URL}${path}#faq` },
    ])

    const withoutHowTo = guidePageSchema({
      path: '/tips',
      name: 'Tips',
      description: 'Tips.',
      hasHowTo: false,
    })
    expect(JSON.stringify(withoutHowTo.hasPart)).not.toContain('#howto')
  })

  test('guide WebPage dates come from content-dates, not from build time', () => {
    const page = guidePageSchema({ path, name: 'Brother', description: 'Brother guide.' })
    expect(page.datePublished).toBe(contentDates[path].published)
    expect(page.dateModified).toBe(contentDates[path].updated)
  })

  test('Article and HowTo point back at the WebPage and the glossary term', () => {
    const article = articleSchema({
      headline: 'H',
      description: 'D',
      path,
      datePublished: '2026-07-31',
    })
    expect(article.isPartOf).toEqual({ '@id': webPageId(path) })
    expect(article.mainEntityOfPage).toEqual({ '@id': webPageId(path) })
    expect(article.about).toEqual({ '@id': BEST_MAN_SPEECH_TERM.id })
    expect(article.dateModified).toBe('2026-07-31')

    const howTo = howToSchema({
      name: 'N',
      description: 'D',
      path,
      steps: [{ title: 'One', description: 'Do it.' }],
    })
    expect(howTo.mainEntityOfPage).toEqual({ '@id': webPageId(path) })
  })

  test('the bachelor party guide can declare a different subject', () => {
    const howTo = howToSchema({
      name: 'N',
      description: 'D',
      path: '/bachelor-party-speech',
      steps: [{ title: 'One', description: 'Do it.' }],
      aboutId: BACHELOR_PARTY_SPEECH_TERM.id,
    })
    expect(howTo.about).toEqual({ '@id': BACHELOR_PARTY_SPEECH_TERM.id })
  })

  test('app pages name the WebApplication as their main entity', () => {
    expect(homePageSchema().mainEntity).toEqual({ '@id': WEBAPP_ID })
    expect(softwareApplicationSchema()['@id']).toBe(WEBAPP_ID)
  })

  test('the home page emits no breadcrumb, because it is the root of one', () => {
    expect(homePageSchema()).not.toHaveProperty('breadcrumb')
  })

  test('breadcrumb @id is derived from the last crumb, which is the current page', () => {
    const crumbs = breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Tips', path: '/tips' },
    ])
    expect(crumbs['@id']).toBe(breadcrumbId('/tips'))
    expect(crumbs.itemListElement).toHaveLength(2)
    expect(crumbs.itemListElement[1].position).toBe(2)
  })
})

describe('FAQ markup', () => {
  test('mirrors the questions it is given, in order', () => {
    const items = [
      { question: 'One?', answer: 'First.' },
      { question: 'Two?', answer: 'Second.' },
    ]
    const faq = faqSchema(items, '/tips')

    expect(faq.mainEntity).toHaveLength(2)
    expect(faq.mainEntity[0].name).toBe('One?')
    expect(faq.mainEntity[0].acceptedAnswer.text).toBe('First.')
    expect(faq.isPartOf).toEqual({ '@id': WEBSITE_ID })
  })
})

describe('glossary terms', () => {
  test('each term points at the page whose visible copy defines it', () => {
    for (const term of [BEST_MAN_SPEECH_TERM, BACHELOR_PARTY_SPEECH_TERM]) {
      const node = definedTermSchema(term)
      expect(node['@id']).toBe(term.id)
      expect(term.id.startsWith(`${term.url}#`)).toBe(true)
      expect(node.description.length).toBeGreaterThan(80)
    }
  })
})

describe('webPageSchema', () => {
  test('collapses the double slash on the home route', () => {
    const page = webPageSchema({ path: '/', name: 'Home', description: 'Home.' })
    expect(page.url).toBe(`${SITE_URL}/`)
    expect(page.primaryImageOfPage.url).toBe(`${SITE_URL}/opengraph-image`)
  })

  test('defaults the OG card to the route that serves it', () => {
    const page = webPageSchema({ path: '/tips', name: 'Tips', description: 'Tips.' })
    expect(page.primaryImageOfPage.url).toBe(`${SITE_URL}/tips/opengraph-image`)
    expect(page.primaryImageOfPage.width).toBe(1200)
    expect(page.primaryImageOfPage.height).toBe(630)
  })
})
