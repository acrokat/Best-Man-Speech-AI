import React from 'react'
import type { FaqInput } from '@/lib/schema'

/**
 * Server-rendered FAQ. Uses native <details> rather than a client-side
 * accordion so every answer is present in the initial HTML — that is what
 * crawlers and AI search engines extract, and it costs no JavaScript.
 */
export default function FaqSection({
  items,
  title = 'Frequently Asked Questions',
}: {
  items: FaqInput[]
  title?: string
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
      <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-center text-foreground mb-10">
        {title}
      </h2>
      <div className="space-y-3">
        {items.map((item, index) => (
          <details
            key={index}
            className="group rounded-2xl border border-border/60 bg-card p-5 sm:p-6 transition-colors hover:border-primary/40"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-base sm:text-lg font-medium tracking-tight">{item.question}</h3>
              <span
                aria-hidden="true"
                className="shrink-0 text-xl leading-none text-primary transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 leading-relaxed text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
