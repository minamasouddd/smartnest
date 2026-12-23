import { createElement, lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { RootLayout } from '@/components/layout/RootLayout'

const HomePage = lazy(() => import('@/pages/HomePage'))
const ShopPage = lazy(() => import('@/pages/ShopPage'))
const ProductDetailsPage = lazy(() => import('@/pages/ProductDetailsPage'))
const CollectionsPage = lazy(() => import('@/pages/CollectionsPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const PrivacyPolicyPage = lazy(() => import('@/pages/PrivacyPolicyPage'))
const AffiliateDisclosurePage = lazy(
  () => import('@/pages/AffiliateDisclosurePage'),
)
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export const router = createBrowserRouter([
  {
    element: createElement(RootLayout),
    children: [
      { path: ROUTES.HOME, element: createElement(HomePage) },
      { path: ROUTES.SHOP, element: createElement(ShopPage) },
      {
        path: ROUTES.PRODUCT_DETAILS,
        element: createElement(ProductDetailsPage),
      },
      { path: ROUTES.COLLECTIONS, element: createElement(CollectionsPage) },
      { path: ROUTES.ABOUT, element: createElement(AboutPage) },
      { path: ROUTES.CONTACT, element: createElement(ContactPage) },
      {
        path: ROUTES.PRIVACY_POLICY,
        element: createElement(PrivacyPolicyPage),
      },
      {
        path: ROUTES.AFFILIATE_DISCLOSURE,
        element: createElement(AffiliateDisclosurePage),
      },
      { path: '*', element: createElement(NotFoundPage) },
    ],
  },
])
