import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageContainer } from '@/components/ui/PageContainer'
import { ProductCard } from '@/components/ui/ProductCard'
import {
  DEMO_COLLECTIONS,
  DEMO_PRODUCTS,
  PRODUCT_CATEGORIES,
} from '@/features/catalog'
import type { CollectionSlug, ProductCategory } from '@/types'

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc'

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const activeCategory = (searchParams.get('category') ?? 'All') as
    | ProductCategory
    | 'All'
  const activeCollection = searchParams.get('collection') as
    | CollectionSlug
    | null
  const searchQuery = searchParams.get('q') ?? ''
  const sortBy = (searchParams.get('sort') ?? 'featured') as SortOption

  const collectionMeta = useMemo(
    () => DEMO_COLLECTIONS.find((c) => c.slug === activeCollection) ?? null,
    [activeCollection],
  )

  const activeFilterCount =
    (activeCategory !== 'All' ? 1 : 0) +
    (activeCollection ? 1 : 0) +
    (sortBy !== 'featured' ? 1 : 0)

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const list = DEMO_PRODUCTS.filter((product) => {
      if (activeCategory !== 'All' && product.category !== activeCategory) {
        return false
      }
      if (
        activeCollection &&
        !product.collections.includes(activeCollection)
      ) {
        return false
      }
      if (query) {
        const haystack =
          `${product.title} ${product.subtitle} ${product.category} ${product.merchantName} ${product.description}`.toLowerCase()
        if (!haystack.includes(query)) {
          return false
        }
      }
      return true
    })

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.createdAt.localeCompare(a.createdAt)
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'featured':
        default:
          return (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0)
      }
    })
  }, [activeCategory, activeCollection, searchQuery, sortBy])

  function updateParam(key: string, value: string | null) {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'All' || value === 'featured') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace: true })
  }

  function resetAllFilters() {
    setSearchParams({}, { replace: true })
    setMobileFiltersOpen(false)
  }

  return (
    <PageContainer className="py-10 sm:py-16">
      {/* Page Header */}
      <div className="border-b border-sand pb-6 sm:pb-8">
        <p className="text-[10px] font-medium tracking-[0.2em] text-taupe uppercase sm:text-[11px]">
          Curated Catalog · Demo Preview
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal text-espresso sm:text-5xl">
          {collectionMeta ? collectionMeta.name : 'Shop Curated Objects'}
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-taupe-dark sm:mt-3">
          {collectionMeta
            ? collectionMeta.description
            : 'Explore home decor, kitchenware, warm lighting, and calm smart-home essentials. All listings and prices shown are demonstration data.'}
        </p>
      </div>

      {/* Search & Mobile Filter Trigger */}
      <div className="mt-6 flex flex-col gap-4 sm:mt-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Full-width Search Input */}
          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-taupe"
              aria-hidden="true"
            />
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <input
              id="shop-search"
              type="search"
              value={searchQuery}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="Search products or merchants..."
              className="min-h-[44px] w-full border border-sand-dark bg-ivory py-2.5 pr-11 pl-10 text-sm text-espresso placeholder:text-taupe-light focus:border-espresso focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => updateParam('q', null)}
                aria-label="Clear search"
                className="absolute top-1/2 right-1 inline-flex min-h-[40px] min-w-[40px] -translate-y-1/2 cursor-pointer items-center justify-center text-taupe hover:text-espresso"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Mobile Filter & Sort Trigger */}
          <div className="flex items-center justify-between gap-3 md:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 border border-sand-dark bg-ivory px-4 text-xs font-medium tracking-[0.14em] text-espresso uppercase transition-colors hover:border-espresso"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>
                Filter &amp; Sort
                {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            <span className="shrink-0 text-xs text-taupe">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'object' : 'objects'}
            </span>
          </div>

          {/* Desktop Sort Select */}
          <div className="hidden items-center gap-3 md:flex">
            <label
              htmlFor="shop-sort-desktop"
              className="text-xs tracking-[0.12em] text-taupe-dark uppercase"
            >
              Sort
            </label>
            <select
              id="shop-sort-desktop"
              value={sortBy}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="min-h-[44px] cursor-pointer border border-sand-dark bg-ivory px-3.5 py-2 text-sm text-espresso focus:border-espresso focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Mobile Expandable Filter & Sort Panel */}
        {mobileFiltersOpen && (
          <div className="border border-sand bg-cream-soft p-4 md:hidden">
            <div className="flex items-center justify-between border-b border-sand pb-3">
              <span className="text-xs font-medium tracking-[0.16em] text-espresso uppercase">
                Categories
              </span>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="min-h-[36px] cursor-pointer text-xs text-taupe-dark underline underline-offset-4 hover:text-espresso"
                >
                  Reset all
                </button>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {(['All', ...PRODUCT_CATEGORIES] as const).map((category) => {
                const isActive = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => updateParam('category', category)}
                    className={`min-h-[44px] cursor-pointer border px-3 py-2 text-xs tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? 'border-espresso bg-espresso text-cream'
                        : 'border-sand-dark bg-ivory text-taupe-dark hover:border-espresso hover:text-espresso'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>

            <div className="mt-4 border-t border-sand pt-4">
              <label
                htmlFor="shop-sort-mobile"
                className="block text-xs font-medium tracking-[0.16em] text-espresso uppercase"
              >
                Sort By
              </label>
              <select
                id="shop-sort-mobile"
                value={sortBy}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="mt-2 min-h-[44px] w-full cursor-pointer border border-sand-dark bg-ivory px-3.5 py-2 text-sm text-espresso focus:border-espresso focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {collectionMeta && (
              <div className="mt-4 border-t border-sand pt-4">
                <button
                  type="button"
                  onClick={() => updateParam('collection', null)}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between border border-taupe bg-beige px-3.5 py-2 text-xs tracking-[0.12em] text-espresso uppercase"
                >
                  <span>Collection: {collectionMeta.name}</span>
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Desktop Category Filter Pills */}
        <div className="hidden flex-wrap items-center gap-2 md:flex">
          {(['All', ...PRODUCT_CATEGORIES] as const).map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => updateParam('category', category)}
                className={`min-h-[44px] cursor-pointer border px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? 'border-espresso bg-espresso text-cream'
                    : 'border-sand-dark bg-ivory text-taupe-dark hover:border-espresso hover:text-espresso'
                }`}
              >
                {category}
              </button>
            )
          })}

          {collectionMeta && (
            <button
              type="button"
              onClick={() => updateParam('collection', null)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-taupe bg-beige px-3.5 py-2 text-xs tracking-[0.12em] text-espresso uppercase transition-colors hover:bg-sand"
            >
              Collection: {collectionMeta.name}
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <p className="hidden text-xs text-taupe md:block">
          Showing {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'object' : 'objects'}
        </p>
      </div>

      {/* Product Grid: 2 cols mobile, 4 cols desktop */}
      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:mt-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-sand bg-cream-soft px-6 py-14 text-center sm:mt-16 sm:py-16">
          <p className="font-serif text-2xl text-espresso">
            No matching pieces found
          </p>
          <p className="mt-2 text-sm text-taupe-dark">
            Try adjusting your search term or clearing the active category
            filters.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-6 min-h-[44px] cursor-pointer bg-espresso px-6 py-3 text-xs font-medium tracking-[0.16em] text-cream uppercase transition-colors hover:bg-espresso-soft"
          >
            Reset Filters
          </button>
        </div>
      )}
    </PageContainer>
  )
}
