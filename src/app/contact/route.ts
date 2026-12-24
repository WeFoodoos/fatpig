import { saveInquiry } from '@/lib/inquiries'

const MAX_BODY_LENGTH = 16_384
const MAX_FIELD_LENGTHS = [254, 1500]

function getRequestOrigin(request: Request) {
  const host = request.headers.get('host')
  if (!host) return new URL(request.url).origin

  const protocol = request.headers.get('x-forwarded-proto') ?? 'http'
  return `${protocol}://${host}`
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin')
  const contentType = request.headers.get('content-type') ?? ''

  if (origin !== getRequestOrigin(request) || !contentType.startsWith('application/json')) {
    return new Response(null, { status: 403 })
  }

  const rawBody = await request.text()
  if (rawBody.length > MAX_BODY_LENGTH) {
    return new Response(null, { status: 413 })
  }

  let data: unknown = null
  try {
    data = JSON.parse(rawBody)
  } catch {
    data = null
  }

  const fields = ['email', 'message'].map((key) => {
    const value =
      data && typeof data === 'object' ? (data as Record<string, unknown>)[key] : undefined
    return typeof value === 'string' ? value.trim() : ''
  })

  if (
    fields.some((value, index) => !value || value.length > MAX_FIELD_LENGTHS[index]) ||
    !/^\S+@\S+\.\S+$/.test(fields[0])
  ) {
    return new Response(null, { status: 400 })
  }

  const saved = await saveInquiry(fields[0], fields[1])
  if (!saved) {
    return Response.json({ ok: false }, { status: 503 })
  }

  return Response.json({ ok: true })
}
