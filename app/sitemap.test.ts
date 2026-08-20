import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, test } from 'vitest'

import sitemap from './sitemap'
import robots from './robots'

const ROOT = path.resolve(__dirname, '..')
const BASE_URL = 'https://www.bestmanspeechai.com'

/**
 * Every route the App Router actually serves as a page. Read from disk rather
 * than hard-coded, so a new page that nobody adds to the sitemap fails here
 * instead of quietly going uncrawled.
 */
function routesOnDisk(): string[] {
  const found: string[] = []

  const walk = (dir: string, prefix: string) => {
    if (fs.existsSync(path.join(dir, 'page.tsx'))) found.push(prefix || '/')

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      // Route groups, private folders, dynamic segments and the API surface
      // are not indexable pages.
      if (/^[._(\[]/.test(entry.name) || entry.name === 'api') continue
      walk(path.join(dir, entry.name), `${prefix}/${entry.name}`)
    }
  }

  walk(path.join(ROOT, 'app'), '')
  return found.sort()
}

const entries = sitemap()
const sitemapPaths = entries.map((e) => new URL(e.url).pathname.replace(/(.)\/$/, '$1')).sort()

describe('sitemap', () => {
  test('lists every page route on disk, and nothing else', () => {
    expect(sitemapPaths).toEqual(routesOnDisk())
  })

  test('lists no URL that robots.txt disallows', () => {
    const disallowed = [robots().rules].flat().flatMap((rule) => [rule.disallow ?? []].flat())

    for (const p of sitemapPaths) {
      for (const blocked of disallowed) {
        expect(p.startsWith(blocked), `${p} is in the sitemap but disallowed`).toBe(false)
      }
    }
  })

  test('every URL is absolute and on the canonical www host', () => {
    for (const entry of entries) {
      expect(entry.url.startsWith(`${BASE_URL}/`)).toBe(true)
    }
  })

  test('lastModified is a real content date, not build time', () => {
    // A sitemap regenerated twice must not change. `new Date()` here would
    // tell crawlers the whole site changed on every deploy, which is a
    // freshness claim the content does not back.
    const today = new Date().toISOString().slice(0, 10)

    for (const entry of sitemap()) {
      expect(typeof entry.lastModified).toBe('string')
      expect(entry.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }

    // One page updated today is normal. Every page updated today means the
    // dates are coming from the clock, not from the content.
    const stampedToday = entries.filter((entry) => entry.lastModified === today)
    expect(stampedToday.length, 'every URL is dated today — build time leaked in').toBeLessThan(
      entries.length
    )

    expect(sitemap()).toEqual(entries)
  })
})

describe('llms.txt', () => {
  const llms = fs.readFileSync(path.join(ROOT, 'public/llms.txt'), 'utf8')
  const llmsFull = fs.readFileSync(path.join(ROOT, 'public/llms-full.txt'), 'utf8')

  test('links every route in the sitemap', () => {
    for (const p of sitemapPaths) {
      if (p === '/') continue // the site itself is the file's H1
      expect(llms, `${p} is missing from llms.txt`).toContain(`${BASE_URL}${p}`)
    }
  })

  test('llms-full.txt covers every guide and tool page', () => {
    const editorial = sitemapPaths.filter(
      (p) => !['/', '/privacy', '/terms', '/creator'].includes(p)
    )

    for (const p of editorial) {
      expect(llmsFull, `${p} is missing from llms-full.txt`).toContain(`URL: ${BASE_URL}${p}`)
    }
  })

  test('both files point at the canonical host only', () => {
    for (const file of [llms, llmsFull]) {
      expect(file).not.toContain('http://')
      expect(file).not.toContain('https://bestmanspeechai.com')
    }
  })
})
