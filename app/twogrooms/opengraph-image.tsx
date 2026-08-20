import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card'

export const alt = 'Best Man Speech for Two Grooms'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function OpengraphImage() {
  return renderOgCard({
    title: 'Best Man Speech for',
    accentTitle: 'Two Grooms',
    subtitle: 'Who speaks, how to honour both, and what to drop.',
  })
}
