/**
 * Per-route WebPage nodes.
 *
 * lib/schema.ts stays a pure builder with no content imports, so the wiring
 * that needs to know about publication dates and which other nodes a route
 * emits lives here instead. One helper per page shape keeps the call site in
 * each page.tsx to a single line, which matters: a WebPage node that lists a
 * `hasPart` @id the page does not actually emit is a broken graph, and the
 * fewer places that list is written out, the harder that is to get wrong.
 */

import { contentDates } from './content-dates'
import {
  articleId,
  faqId,
  howToId,
  webPageSchema,
  BEST_MAN_SPEECH_TERM_ID,
  ORGANIZATION_ID,
  WEBAPP_ID,
  SITE_DESCRIPTION,
  SITE_NAME,
} from './schema'

/**
 * An editorial guide: Article + FAQPage, usually a HowTo, and a byline whose
 * dates must match the ones in the Article node.
 */
export function guidePageSchema({
  path,
  name,
  description,
  hasHowTo = true,
  aboutId = BEST_MAN_SPEECH_TERM_ID,
}: {
  path: string
  name: string
  description: string
  hasHowTo?: boolean
  aboutId?: string
}) {
  const dates = contentDates[path]

  return webPageSchema({
    path,
    name,
    description,
    datePublished: dates?.published,
    dateModified: dates?.updated,
    aboutId,
    partIds: [articleId(path), ...(hasHowTo ? [howToId(path)] : []), faqId(path)],
  })
}

/** A page whose primary subject is the generator itself. */
export function appPageSchema({
  path,
  name,
  description,
  hasFaq = false,
}: {
  path: string
  name: string
  description: string
  hasFaq?: boolean
}) {
  return webPageSchema({
    path,
    name,
    description,
    mainEntityId: WEBAPP_ID,
    aboutId: BEST_MAN_SPEECH_TERM_ID,
    partIds: hasFaq ? [faqId(path)] : [],
  })
}

/** The home page. No breadcrumb trail — it is the root of one. */
export function homePageSchema() {
  return webPageSchema({
    path: '/',
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    imagePath: '/opengraph-image',
    hasBreadcrumb: false,
    mainEntityId: WEBAPP_ID,
    aboutId: BEST_MAN_SPEECH_TERM_ID,
    partIds: [faqId('/')],
  })
}

/** Privacy and terms: no OG card of their own, so they reuse the site card. */
export function legalPageSchema({
  path,
  name,
  description,
}: {
  path: string
  name: string
  description: string
}) {
  return webPageSchema({
    path,
    name,
    description,
    imagePath: '/opengraph-image',
    aboutId: ORGANIZATION_ID,
  })
}
