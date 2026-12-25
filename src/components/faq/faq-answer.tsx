import type { ReactNode } from 'react'

const URL_PATTERN = /https?:\/\/[^\s]+/g

type Segment = { text: string; href?: string }

/**
 * Splits answer copy into plain-text and link segments. Trailing punctuation is kept outside the
 * link so a form URL followed by a full stop still renders as a clean, clickable address.
 */
function splitLinks(text: string): Segment[] {
  const segments: Segment[] = []
  let cursor = 0

  for (const match of text.matchAll(URL_PATTERN)) {
    const raw = match[0]
    const trailing = raw.match(/[.,;:!?)]+$/)?.[0] ?? ''
    const url = trailing ? raw.slice(0, -trailing.length) : raw
    const start = match.index

    if (start > cursor) {
      segments.push({ text: text.slice(cursor, start) })
    }
    segments.push({ text: url, href: url })
    if (trailing) segments.push({ text: trailing })
    cursor = start + raw.length
  }

  if (cursor < text.length) segments.push({ text: text.slice(cursor) })
  return segments
}

function renderSegments(text: string): ReactNode[] {
  return splitLinks(text).map((segment, index) =>
    segment.href ? (
      <a key={index} href={segment.href} target="_blank" rel="noopener noreferrer">
        {segment.text}
      </a>
    ) : (
      segment.text
    ),
  )
}

/** Renders FAQ answer copy, turning any URL in the text into an external link. */
export function FaqAnswer({ text }: { text: string }) {
  return <p>{renderSegments(text)}</p>
}
