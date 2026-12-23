import { Check, Globe, Mail } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { PageContainer } from '@/components/ui/PageContainer'

interface FormValues {
  name: string
  email: string
  topic: string
  message: string
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  topic: 'General Inquiry',
  message: '',
}

export default function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<Partial<FormValues>>({})
  const [submitted, setSubmitted] = useState(false)

  function validate(data: FormValues): Partial<FormValues> {
    const nextErrors: Partial<FormValues> = {}
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }
    if (
      !data.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please include a message of at least 10 characters.'
    }
    return nextErrors
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setErrors({})
    setSubmitted(true)
    setValues(INITIAL_VALUES)
  }

  function updateField(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <PageContainer className="py-12 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Info */}
        <div className="lg:col-span-5">
          <p className="text-[11px] font-medium tracking-[0.2em] text-taupe uppercase">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-espresso sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-taupe-dark">
            Questions about a featured piece, editorial collaborations, or
            merchant partnerships? Send us a note using the demonstration form.
          </p>

          <div className="mt-10 space-y-6 border-t border-sand pt-8">
            <div className="flex items-start gap-3.5">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-taupe-dark"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-espresso uppercase">
                  Editorial Desk (Demo)
                </p>
                <p className="mt-1 text-sm text-taupe-dark">
                  hello@smartnest.example
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Globe
                className="mt-0.5 h-4 w-4 shrink-0 text-taupe-dark"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium tracking-[0.14em] text-espresso uppercase">
                  Regions Served
                </p>
                <p className="mt-1 text-sm text-taupe-dark">
                  United States · United Arab Emirates · United Kingdom · Europe
                  · International
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <div className="border border-sand bg-ivory p-6 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-beige text-espresso">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-serif text-3xl text-espresso">
                  Message Received (Demo)
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-taupe-dark">
                  Thank you for testing the SmartNest contact form. In this
                  frontend preview, no data is transmitted or stored.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 cursor-pointer border border-espresso px-6 py-3 text-xs font-medium tracking-[0.16em] text-espresso uppercase transition-colors hover:bg-espresso hover:text-cream"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium tracking-[0.14em] text-espresso uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full border border-sand-dark bg-cream px-4 py-3 text-sm text-espresso placeholder:text-taupe-light focus:border-espresso focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-espresso-soft">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium tracking-[0.14em] text-espresso uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full border border-sand-dark bg-cream px-4 py-3 text-sm text-espresso placeholder:text-taupe-light focus:border-espresso focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-espresso-soft">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium tracking-[0.14em] text-espresso uppercase"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={values.topic}
                    onChange={(e) => updateField('topic', e.target.value)}
                    className="mt-2 w-full cursor-pointer border border-sand-dark bg-cream px-4 py-3 text-sm text-espresso focus:border-espresso focus:outline-none"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Brand & Merchant Partnership">
                      Brand &amp; Merchant Partnership
                    </option>
                    <option value="Editorial Submission">
                      Editorial Submission
                    </option>
                    <option value="Press & Media">Press &amp; Media</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium tracking-[0.14em] text-espresso uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="How can we help?"
                    className="mt-2 w-full border border-sand-dark bg-cream px-4 py-3 text-sm text-espresso placeholder:text-taupe-light focus:border-espresso focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-espresso-soft">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="min-h-[48px] w-full cursor-pointer bg-espresso px-8 py-4 text-xs font-medium tracking-[0.18em] text-cream uppercase transition-colors hover:bg-espresso-soft sm:w-auto"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </PageContainer>
  )
}
