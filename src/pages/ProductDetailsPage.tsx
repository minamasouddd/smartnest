import { ArrowLeft, Check, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { PageContainer } from '@/components/ui/PageContainer'
import { ProductCard } from '@/components/ui/ProductCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import {
  formatDemoPrice,
  getProductBySlug,
  getRelatedProducts,
} from '@/features/catalog'

export default function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined
  const [selection, setSelection] = useState<{
    slug: string | undefined
    index: number
  }>({ slug, index: 0 })

  const selectedImageIndex = selection.slug === slug ? selection.index : 0

  if (!product) {
    return (
      <PageContainer className="py-20 text-center">
        <h1 className="font-serif text-3xl text-espresso sm:text-4xl">
          Product Not Found
        </h1>
        <p className="mt-3 text-sm text-taupe-dark">
          This piece is no longer in our demonstration catalog.
        </p>
        <Link
          to={ROUTES.SHOP}
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 bg-espresso px-6 py-3 text-xs font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-espresso-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Shop
        </Link>
      </PageContainer>
    )
  }

  const activeImage = product.images[selectedImageIndex] ?? product.images[0]
  const relatedProducts = getRelatedProducts(product, 4)
  const formattedPrice = formatDemoPrice(product.price, product.currency)

  return (
    <div className="pb-24 md:pb-0">
      <PageContainer className="py-8 sm:py-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-[11px] tracking-[0.14em] text-taupe uppercase sm:mb-8 sm:text-xs"
        >
          <Link
            to={ROUTES.SHOP}
            className="inline-flex min-h-[36px] items-center transition-colors hover:text-espresso"
          >
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`${ROUTES.SHOP}?category=${encodeURIComponent(product.category)}`}
            className="inline-flex min-h-[36px] items-center transition-colors hover:text-espresso"
          >
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-espresso">{product.title}</span>
        </nav>

        {/* Main Product Layout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Image Gallery */}
          <div className="lg:col-span-7">
            <div className="aspect-[4/5] overflow-hidden bg-beige">
              <img
                src={activeImage}
                alt={product.title}
                decoding="async"
                className="h-full w-full object-cover transition-opacity duration-300"
              />
            </div>

            {product.images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2.5 sm:mt-4 sm:grid-cols-5 sm:gap-3">
                {product.images.map((imageUrl, index) => {
                  const isSelected = index === selectedImageIndex
                  return (
                    <button
                      key={imageUrl + index}
                      type="button"
                      onClick={() => setSelection({ slug, index })}
                      aria-label={`View image ${index + 1} of ${product.title}`}
                      className={`aspect-square min-h-[44px] cursor-pointer overflow-hidden border bg-beige transition-all ${
                        isSelected
                          ? 'border-espresso ring-1 ring-espresso'
                          : 'border-sand opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imageUrl}
                        alt={`${product.title} view ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand pb-3.5 text-[11px] tracking-[0.15em] text-taupe uppercase sm:pb-4 sm:text-xs">
              <span>{product.category}</span>
              <span>Partner: {product.merchantName}</span>
            </div>

            <h1 className="mt-4 font-serif text-3xl leading-tight font-normal text-espresso sm:mt-5 sm:text-5xl">
              {product.title}
            </h1>
            <p className="mt-2 text-sm text-taupe-dark sm:text-base">
              {product.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-baseline gap-2.5 sm:mt-6 sm:gap-3">
              <span className="text-2xl font-medium text-espresso">
                {formattedPrice}
              </span>
              <span className="text-xs text-taupe">
                Illustrative demo price · Not a verified offer
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-espresso-soft sm:mt-6">
              {product.description}
            </p>

            {/* Highlights */}
            <div className="mt-7 border-t border-sand pt-6 sm:mt-8">
              <h2 className="text-xs font-medium tracking-[0.18em] text-espresso uppercase">
                Product Highlights
              </h2>
              <ul className="mt-4 space-y-2.5">
                {product.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-taupe-dark"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-taupe"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary Shop Now CTA */}
            <div className="mt-8 sm:mt-9">
              <a
                href={product.demoAffiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-espresso px-6 py-4 text-xs font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-espresso-soft sm:px-8"
              >
                Shop Now at {product.merchantName}
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-3 text-center text-xs leading-relaxed text-taupe">
                Demo external destination for testing. In production, this
                button routes through an Awin affiliate partner link.{' '}
                <Link
                  to={ROUTES.AFFILIATE_DISCLOSURE}
                  className="inline-block py-1 underline underline-offset-4 hover:text-espresso"
                >
                  Affiliate Disclosure
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 border-t border-sand pt-12 sm:mt-20 sm:pt-16">
            <SectionHeading
              eyebrow="Continue Exploring"
              title="Related Pieces"
              actionLabel="View All"
              actionTo={ROUTES.SHOP}
            />
            <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:mt-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </PageContainer>

      {/* Mobile Sticky Bottom Purchase Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-sand bg-cream/95 px-4 py-3 backdrop-blur-sm md:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs text-taupe-dark">{product.title}</p>
            <p className="text-base font-medium text-espresso">
              {formattedPrice}
            </p>
          </div>
          <a
            href={product.demoAffiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 bg-espresso px-5 text-xs font-medium tracking-[0.14em] text-cream uppercase transition-colors hover:bg-espresso-soft"
          >
            Shop Now
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
