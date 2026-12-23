export type RegionCode = 'US' | 'AE' | 'GB' | 'EU' | 'INTL'

export type ProductCategory =
  | 'Home Decor'
  | 'Kitchen'
  | 'Lighting'
  | 'Smart Home'
  | 'Lifestyle'

export type CollectionSlug =
  | 'best-sellers'
  | 'home-essentials'
  | 'smart-living'
  | 'everyday-favorites'

export interface Product {
  id: string
  slug: string
  title: string
  subtitle: string
  category: ProductCategory
  collections: CollectionSlug[]
  price: number
  currency: string
  merchantName: string
  demoAffiliateUrl: string
  images: string[]
  description: string
  highlights: string[]
  isTrending?: boolean
  isEditorsPick?: boolean
  createdAt: string
}

export interface CollectionItem {
  slug: CollectionSlug
  name: string
  tagline: string
  description: string
  image: string
}

export interface CategoryMeta {
  name: ProductCategory
  description: string
  image: string
}
