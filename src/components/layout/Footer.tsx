import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { PageContainer } from '@/components/ui/PageContainer'

const CURRENT_YEAR = new Date().getFullYear()

const DISCOVER_LINKS = [
  { label: 'Shop All', to: ROUTES.SHOP },
  { label: 'Collections', to: ROUTES.COLLECTIONS },
  { label: 'Home Decor', to: `${ROUTES.SHOP}?category=Home+Decor` },
  { label: 'Lighting', to: `${ROUTES.SHOP}?category=Lighting` },
  { label: 'Smart Home', to: `${ROUTES.SHOP}?category=Smart+Home` },
] as const

const COMPANY_LINKS = [
  { label: 'About SmartNest', to: ROUTES.ABOUT },
  { label: 'Contact', to: ROUTES.CONTACT },
  { label: 'Privacy Policy', to: ROUTES.PRIVACY_POLICY },
  { label: 'Affiliate Disclosure', to: ROUTES.AFFILIATE_DISCLOSURE },
] as const

export function Footer() {
  return (
    <footer className="border-t border-sand bg-cream-soft">
      <PageContainer className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to={ROUTES.HOME}
              className="inline-block font-serif text-2xl font-medium tracking-[0.18em] text-espresso uppercase"
            >
              SMARTNEST
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-taupe-dark">
              An editorial discovery destination for intentional homeware,
              warm lighting, and calm everyday technology across the US, UAE,
              UK, and Europe.
            </p>
            <p className="mt-4 text-xs text-taupe">
              Demonstration storefront: product listings, pricing, and outbound
              links are illustrative only.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:col-start-7">
            <div>
              <h3 className="text-[11px] font-medium tracking-[0.18em] text-espresso uppercase">
                Discover
              </h3>
              <ul className="mt-3 space-y-1">
                {DISCOVER_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-[40px] items-center text-sm text-taupe-dark transition-colors hover:text-espresso"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium tracking-[0.18em] text-espresso uppercase">
                Information
              </h3>
              <ul className="mt-3 space-y-1">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-[40px] items-center text-sm text-taupe-dark transition-colors hover:text-espresso"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-sand pt-8 text-xs text-taupe sm:mt-12 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} SmartNest. All rights reserved.</p>
          <p className="leading-relaxed">
            Affiliate Disclosure: SmartNest may earn a commission on qualifying
            purchases through partner links.{' '}
            <Link
              to={ROUTES.AFFILIATE_DISCLOSURE}
              className="inline-block py-1 underline underline-offset-4 transition-colors hover:text-espresso"
            >
              Read disclosure
            </Link>
          </p>
        </div>
      </PageContainer>
    </footer>
  )
}
