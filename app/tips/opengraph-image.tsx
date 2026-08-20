import { renderOgCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card'

export const alt = "Best Man Speech Tips: Do's and Don'ts"
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function OpengraphImage() {
  return renderOgCard({
    title: 'Best Man Speech',
    accentTitle: 'Tips',
    subtitle: 'What to say, what to cut, and how long to speak.',
  })
}
