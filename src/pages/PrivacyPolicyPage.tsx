import { PageContainer } from '@/components/ui/PageContainer'

export default function PrivacyPolicyPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <article className="mx-auto max-w-3xl">
        <p className="text-[11px] font-medium tracking-[0.2em] text-taupe uppercase">
          Legal &amp; Compliance
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-espresso sm:text-5xl">
          Privacy Policy
        </h1>

        <div className="mt-6 border border-sand-dark bg-beige/60 p-4 text-xs leading-relaxed text-espresso-soft">
          <strong>Sample Draft Notice:</strong> The text below is illustrative
          placeholder copy created for layout review and must be reviewed and
          customized by qualified legal counsel before production launch.
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-taupe-dark">
          <section>
            <h2 className="font-serif text-2xl text-espresso">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              SmartNest is designed as a lightweight discovery platform. In a
              live environment, we may collect minimal information you
              voluntarily provide—such as your email address when subscribing to
              editorial dispatches or submitting a contact inquiry.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso">
              2. Cookies &amp; Affiliate Tracking
            </h2>
            <p className="mt-2">
              When you click an outbound partner link (such as an Awin affiliate
              link), the partner network or merchant may set a cookie in your
              browser solely to attribute qualifying purchases. SmartNest does
              not sell personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso">
              3. International Visitors
            </h2>
            <p className="mt-2">
              SmartNest serves visitors across the United States, United Arab
              Emirates, United Kingdom, European Union, and internationally.
              Final privacy terms will reflect applicable regional regulations
              including GDPR and UK GDPR upon launch.
            </p>
          </section>
        </div>
      </article>
    </PageContainer>
  )
}
