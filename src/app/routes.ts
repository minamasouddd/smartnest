export const ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  PRODUCT_DETAILS: '/products/:slug',
  COLLECTIONS: '/collections',
  ABOUT: '/about',
  CONTACT: '/contact',
  PRIVACY_POLICY: '/privacy-policy',
  AFFILIATE_DISCLOSURE: '/affiliate-disclosure',
} as const

export function getProductDetailsPath(slug: string): string {
  return `/products/${encodeURIComponent(slug)}`
}
