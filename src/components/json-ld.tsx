/**
 * Injects a JSON-LD graph into the page. `<` is escaped as `\u003c` so a string value can never
 * close the surrounding script tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
