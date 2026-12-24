import type { ReactNode } from 'react'

const URL_PATTERN = /https?:\/\/[^\s]+/g

type Segment = { text: string; href?: string }

function splitLinks(text: string): Segment[] {
  const segments: Segment[] = []
  let cursor = 0
  let match: RegExpExecArray | null

  URL_PATTERN.lastIndex = 0
  while ((match = URL_PATTERN.exec(text)) !== null) {
    const raw = match[0]
    const trailing = raw.match(/[.,;:!?)]+$/)?.[0] ?? ''
    const url = trailing ? raw.slice(0, -trailing.length) : raw

    if (match.index > cursor) {
      segments.push({ text: text.slice(cursor, match.index) })
    }
    segments.push({ text: url, href: url })
    if (trailing) segments.push({ text: trailing })
    cursor = match.index + raw.length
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

export function FaqAnswer({ text }: { text: string }) {
  return <p>{renderSegments(text)}</p>
}
