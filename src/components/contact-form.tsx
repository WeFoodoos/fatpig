'use client'

import { useState, type FormEvent } from 'react'

export function ContactForm() {
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    const form = event.currentTarget
    const body = Object.fromEntries(new FormData(form))

    setSending(true)
    setStatus('Sending…')

    try {
      const response = await fetch('/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok || !result?.ok) {
        setStatus(
          response.status === 503
            ? 'Sending is temporarily unavailable. Please try again later.'
            : 'Could not send. Check your details and try again.',
        )
        return
      }

      form.reset()
      setStatus('Request received.')
    } catch {
      setStatus('Could not send. Check your details and try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input required type="email" name="email" maxLength={254} />
        </label>
        <label>
          Message
          <textarea required name="message" maxLength={1500} rows={4} />
        </label>
        <button className="cta" type="submit" disabled={sending}>
          Send request
        </button>
      </form>
      <p role="status">{status}</p>
    </>
  )
}
