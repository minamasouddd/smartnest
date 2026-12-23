import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { PageContainer } from '@/components/ui/PageContainer'

const PILLARS = [
  {
    number: '01',
    title: 'Material Honesty',
    body: 'We favor natural stone, washed Belgian flax, mouth-blown glass, and warm hardwoods that age gracefully inside real homes.',
  },
  {
    number: '02',
    title: 'Quiet Utility',
    body: 'From pour-over carafes to circadian bedside lighting, every piece earns its place through daily function without visual noise.',
  },
  {
    number: '03',
    title: 'International Perspective',
    body: 'Curated for readers across the United States, United Arab Emirates, United Kingdom, Europe, and international destinations.',
  },
] as const

export default function AboutPage() {
  return (
    <div>
      {/* Editorial Intro */}
      <section className="border-b border-sand bg-cream-soft py-14 sm:py-20">
        <PageContainer>
          <div className="max-w-3xl">
            <p className="text-[11px] font-medium tracking-[0.2em] text-taupe uppercase">
              About SmartNest
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight font-normal text-espresso sm:text-6xl">
              A Calmer Way to Discover Objects for the Home.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-taupe-dark">
              SmartNest is an independent editorial discovery platform dedicated
              to thoughtful homeware, architectural lighting, and understated
              lifestyle essentials. We partner with respected retail merchants
              so you can explore considered pieces in one serene setting.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* Split Brand Story */}
      <section className="py-16 sm:py-24">
        <PageContainer>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="aspect-[4/5] overflow-hidden bg-beige">
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85"
                  alt="Calm neutral lounge chair and warm interior styling"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.2em] text-taupe uppercase">
                Our Approach
              </p>
              <h2 className="mt-3 font-serif text-3xl text-espresso sm:text-4xl">
                Curated, Never Crowded.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-taupe-dark">
                Modern online shopping often feels loud and transactional.
                SmartNest was conceived as an antidote—an unhurried catalog
                where warm neutrals, tactile photography, and clear editorial
                notes help you choose pieces that truly belong in your space.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-taupe-dark">
                When a piece catches your eye, our partner links connect you
                directly to the merchant to complete your purchase on their
                official storefront.
              </p>

              <div className="mt-8">
                <Link
                  to={ROUTES.COLLECTIONS}
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-espresso px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-espresso-soft sm:w-auto"
                >
                  Explore Collections
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Three Pillars */}
      <section className="border-t border-sand bg-ivory py-16 sm:py-24">
        <PageContainer>
          <div className="grid gap-10 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.number} className="border-t border-sand-dark pt-6">
                <span className="font-serif text-2xl text-taupe">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-serif text-2xl text-espresso">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-taupe-dark">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>
    </div>
  )
}
