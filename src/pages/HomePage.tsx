import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { NewsletterSection } from '@/components/ui/NewsletterSection'
import { PageContainer } from '@/components/ui/PageContainer'
import { ProductCard } from '@/components/ui/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '@/features/catalog'

const TRENDING_PRODUCTS = DEMO_PRODUCTS.filter((p) => p.isTrending).slice(0, 4)
const EDITORS_PICKS = DEMO_PRODUCTS.filter((p) => p.isEditorsPick).slice(0, 4)

export default function HomePage() {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="relative overflow-hidden border-b border-sand bg-cream-soft">
        <PageContainer className="py-8 sm:py-16 lg:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <p className="text-[10px] font-medium tracking-[0.22em] text-taupe uppercase sm:text-[11px]">
                Curated International Edit
              </p>
              <h1 className="mt-3 font-serif text-[38px] leading-[1.08] font-normal text-espresso sm:mt-4 sm:text-6xl lg:text-[64px]">
                Make Room for Better Living.
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-taupe-dark sm:mt-6 sm:text-base">
                SmartNest brings together tactile homeware, architectural
                lighting, and quiet everyday technology from trusted design
                merchants across the US, UAE, UK, and Europe.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <Link
                  to={ROUTES.COLLECTIONS}
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-espresso px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-espresso-soft sm:w-auto"
                >
                  Discover Collection
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to={ROUTES.SHOP}
                  className="inline-flex min-h-[44px] items-center justify-center text-xs font-medium tracking-[0.16em] text-espresso uppercase underline decoration-taupe underline-offset-8 transition-colors hover:text-taupe-dark sm:justify-start"
                >
                  Browse All Objects
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden bg-beige sm:aspect-[16/11]">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
                  alt="Warm minimalist living room with travertine table and soft linen seating"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Featured Categories */}
      <section className="py-12 sm:py-16 lg:py-24">
        <PageContainer>
          <SectionHeading
            eyebrow="Browse by Room & Ritual"
            title="Featured Categories"
            subtitle="Five considered disciplines—each selected for material honesty and lasting utility."
            actionLabel="View Shop"
            actionTo={ROUTES.SHOP}
          />

          <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-5">
            {DEMO_CATEGORIES.map((category, index) => {
              const isLastOdd = index === DEMO_CATEGORIES.length - 1
              return (
                <Link
                  key={category.name}
                  to={`${ROUTES.SHOP}?category=${encodeURIComponent(category.name)}`}
                  className={`group block min-w-0 ${
                    isLastOdd ? 'col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <div
                    className={`overflow-hidden bg-beige ${
                      isLastOdd
                        ? 'aspect-[16/9] lg:aspect-[4/5]'
                        : 'aspect-[4/5]'
                    }`}
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out sm:group-hover:scale-[1.04]"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-lg text-espresso transition-colors group-hover:text-taupe-dark sm:mt-4 sm:text-xl">
                    {category.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-taupe-dark">
                    {category.description}
                  </p>
                </Link>
              )
            })}
          </div>
        </PageContainer>
      </section>

      {/* Trending Products */}
      <section className="border-t border-sand bg-ivory py-12 sm:py-16 lg:py-24">
        <PageContainer>
          <SectionHeading
            eyebrow="Most Explored"
            title="Trending Now"
            subtitle="Objects resonating with our international community this season. Prices shown are illustrative demo figures."
            actionLabel="Shop All"
            actionTo={ROUTES.SHOP}
          />

          <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
            {TRENDING_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Editorial Promotional Section */}
      <section className="border-t border-sand bg-beige/60 py-12 sm:py-16 lg:py-24">
        <PageContainer>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-sand sm:aspect-[5/4]">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85"
                  alt="Warm beige interior corner with ceramic vase and soft natural light"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[10px] font-medium tracking-[0.2em] text-taupe uppercase sm:text-[11px]">
                Editorial Philosophy
              </p>
              <h2 className="mt-2.5 font-serif text-3xl leading-tight text-espresso sm:mt-3 sm:text-5xl">
                Fewer Things, Chosen With Intention.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-taupe-dark sm:mt-5 sm:text-base">
                Rather than overwhelming you with endless marketplace listings,
                SmartNest curates a focused edit of home and lifestyle pieces
                defined by calm proportions, natural materials, and enduring
                craftsmanship.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-taupe-dark sm:mt-4">
                Every selection links directly to verified retail partners so
                you can discover, compare, and shop with clarity—wherever you
                call home.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-5">
                <Link
                  to={ROUTES.ABOUT}
                  className="inline-flex min-h-[44px] items-center justify-center border border-espresso px-6 py-3 text-xs font-medium tracking-[0.16em] text-espresso uppercase transition-colors hover:bg-espresso hover:text-cream sm:justify-start"
                >
                  Our Story
                </Link>
                <Link
                  to={ROUTES.COLLECTIONS}
                  className="inline-flex min-h-[44px] items-center justify-center text-xs font-medium tracking-[0.16em] text-espresso uppercase underline decoration-taupe underline-offset-8 transition-colors hover:text-taupe-dark sm:justify-start"
                >
                  Explore Collections
                </Link>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Editor's Picks */}
      <section className="border-t border-sand py-12 sm:py-16 lg:py-24">
        <PageContainer>
          <SectionHeading
            eyebrow="Curator Selection"
            title="Editor's Picks"
            subtitle="Standout silhouettes in natural travertine, brushed brass, and matte stoneware."
            actionLabel="View Collections"
            actionTo={ROUTES.COLLECTIONS}
          />

          <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
            {EDITORS_PICKS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Newsletter */}
      <NewsletterSection />
    </div>
  )
}
