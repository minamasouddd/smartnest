import { Check } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { PageContainer } from '@/components/ui/PageContainer'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = email.trim()

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="border-t border-sand bg-cream-soft py-14 sm:py-24">
      <PageContainer>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-medium tracking-[0.2em] text-taupe uppercase sm:text-[11px]">
            The SmartNest Dispatch
          </p>
          <h2 className="mt-2 font-serif text-3xl text-espresso sm:text-4xl">
            Quietly Curated, Delivered Weekly
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-taupe-dark">
            Receive seasonal home edits, architectural lighting finds, and
            thoughtful objects for everyday living. (Demo subscription form — no
            emails are stored.)
          </p>

          {submitted ? (
            <div className="mx-auto mt-8 inline-flex items-center gap-2.5 border border-sand-dark bg-ivory px-5 py-3.5 text-left text-sm text-espresso">
              <Check
                className="h-4 w-4 shrink-0 text-taupe-dark"
                aria-hidden="true"
              />
              <span>
                Thank you. Your demo subscription has been recorded for preview.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Enter your email address"
                className="min-h-[48px] flex-1 border border-sand-dark bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-taupe-light focus:border-espresso focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[48px] cursor-pointer bg-espresso px-7 py-3 text-xs font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-espresso-soft"
              >
                Subscribe
              </button>
            </form>
          )}

          {error && (
            <p role="alert" className="mt-3 text-xs text-espresso-soft">
              {error}
            </p>
          )}
        </div>
      </PageContainer>
    </section>
  )
}
