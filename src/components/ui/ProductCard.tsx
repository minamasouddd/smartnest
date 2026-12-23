import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProductDetailsPath } from '@/app/routes'
import { formatDemoPrice } from '@/features/catalog'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const detailsPath = getProductDetailsPath(product.slug)

  return (
    <article className="group flex min-w-0 flex-col">
      <Link
        to={detailsPath}
        className="block overflow-hidden bg-beige"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out sm:group-hover:scale-[1.03]"
          />
          <span
            className="absolute right-2.5 bottom-2.5 hidden h-8 w-8 items-center justify-center rounded-full bg-cream/90 text-espresso opacity-0 backdrop-blur-xs transition-opacity duration-300 sm:inline-flex sm:group-hover:opacity-100"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      <div className="mt-3 flex flex-1 flex-col justify-between gap-1.5 sm:mt-4 sm:gap-2">
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.12em] text-taupe uppercase sm:text-[11px] sm:tracking-[0.14em]">
            <span className="truncate">{product.category}</span>
            <span className="hidden truncate sm:inline">
              {product.merchantName}
            </span>
          </div>

          <h3 className="mt-1 font-serif text-base leading-snug text-espresso transition-colors group-hover:text-taupe-dark sm:mt-1.5 sm:text-xl">
            <Link
              to={detailsPath}
              className="line-clamp-2 inline-block py-0.5"
            >
              {product.title}
            </Link>
          </h3>

          <p className="mt-1 hidden line-clamp-1 text-xs text-taupe-dark sm:block">
            {product.subtitle}
          </p>
        </div>

        <p className="text-sm font-medium text-espresso">
          {formatDemoPrice(product.price, product.currency)}
        </p>
      </div>
    </article>
  )
}
