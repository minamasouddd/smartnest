import { PageContainer } from '@/components/ui/PageContainer'

export default function AffiliateDisclosurePage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <article className="mx-auto max-w-3xl">
        <p className="text-[11px] font-medium tracking-[0.2em] text-taupe uppercase">
          Transparency
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-espresso sm:text-5xl">
          Affiliate Disclosure
        </h1>

        <div className="mt-6 border border-sand-dark bg-beige/60 p-4 text-xs leading-relaxed text-espresso-soft">
          <strong>Sample Draft Notice:</strong> This disclosure is sample copy
          for preview purposes and should be finalized with exact partner and
          regulatory wording (FTC, ASA, EU/UAE guidelines) prior to launch.
        </div>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-taupe-dark">
          <section>
            <h2 className="font-serif text-2xl text-espresso">
              How SmartNest Works
            </h2>
            <p className="mt-2">
              SmartNest curates home, lighting, kitchen, smart living, and
              lifestyle products from independent brands and international
              retailers. When you click a &ldquo;Shop Now&rdquo; link and make
              a qualifying purchase on a partner merchant&rsquo;s website,
              SmartNest may earn an affiliate commission through the Awin
              network at no additional cost to you.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso">
              Editorial Independence
            </h2>
            <p className="mt-2">
              Our curation is guided by material quality, functional utility,
              and timeless design. Commission relationships do not guarantee
              placement, and all product prices and availability remain subject
              to each merchant&rsquo;s official storefront.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-espresso">
              Demonstration Catalog Note
            </h2>
            <p className="mt-2">
              During this frontend preview phase, all featured products,
              merchant names, prices, and outbound destinations are
              demonstration data only and do not represent live commercial
              offers.
            </p>
          </section>
        </div>
      </article>
    </PageContainer>
  )
}
