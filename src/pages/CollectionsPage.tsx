import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { PageContainer } from '@/components/ui/PageContainer'
import { DEMO_COLLECTIONS, DEMO_PRODUCTS } from '@/features/catalog'

export default function CollectionsPage() {
  return (
    <PageContainer className="py-12 sm:py-16">
      <div className="max-w-2xl border-b border-sand pb-8">
        <p className="text-[11px] font-medium tracking-[0.2em] text-taupe uppercase">
          Curated Edits
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-espresso sm:text-5xl">
          Collections
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-taupe-dark">
          Four seasonal themes organizing our demonstration catalog by how you
          live, host, and unwind.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {DEMO_COLLECTIONS.map((collection) => {
          const itemCount = DEMO_PRODUCTS.filter((p) =>
            p.collections.includes(collection.slug),
          ).length

          return (
            <article
              key={collection.slug}
              className="group flex flex-col border border-sand bg-ivory"
            >
              <Link
                to={`${ROUTES.SHOP}?collection=${collection.slug}`}
                className="block aspect-[16/10] overflow-hidden bg-beige"
              >
                <img
                  src={collection.image}
                  alt={collection.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.14em] text-taupe uppercase sm:text-[11px] sm:tracking-[0.16em]">
                    <span>{collection.tagline}</span>
                    <span>{itemCount} Pieces</span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-2xl text-espresso sm:mt-3 sm:text-3xl">
                    {collection.name}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-taupe-dark sm:mt-3">
                    {collection.description}
                  </p>
                </div>

                <div className="mt-5 pt-1 sm:mt-7 sm:pt-2">
                  <Link
                    to={`${ROUTES.SHOP}?collection=${collection.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium tracking-[0.16em] text-espresso uppercase transition-colors group-hover:text-taupe-dark"
                  >
                    Explore Collection
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </PageContainer>
  )
}
