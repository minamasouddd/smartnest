import { Globe, Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { PageContainer } from '@/components/ui/PageContainer'

const NAV_ITEMS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Shop', to: ROUTES.SHOP },
  { label: 'Collections', to: ROUTES.COLLECTIONS },
  { label: 'About', to: ROUTES.ABOUT },
  { label: 'Contact', to: ROUTES.CONTACT },
] as const

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = searchQuery.trim()
    setSearchOpen(false)
    setMobileMenuOpen(false)
    if (trimmed) {
      navigate(`${ROUTES.SHOP}?q=${encodeURIComponent(trimmed)}`)
      setSearchQuery('')
    } else {
      navigate(ROUTES.SHOP)
    }
  }

  return (
    <header className="sticky top-0 z-40">
      {/* Announcement Bar */}
      <div className="bg-espresso text-cream">
        <PageContainer>
          <p className="py-2 text-center text-[10px] leading-snug tracking-[0.12em] uppercase sm:text-[11px] sm:tracking-[0.18em]">
            Curated Home &amp; Lifestyle · US · UK · UAE · Europe · Demo
          </p>
        </PageContainer>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-sand bg-cream/95 backdrop-blur-sm">
        <PageContainer>
          <div className="flex h-16 items-center justify-between gap-2 sm:h-20 sm:gap-4">
            <Link
              to={ROUTES.HOME}
              onClick={() => setMobileMenuOpen(false)}
              className="shrink-0 font-serif text-xl font-medium tracking-[0.14em] text-espresso uppercase sm:text-[26px] sm:tracking-[0.18em]"
            >
              SMARTNEST
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-8 md:flex"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.HOME}
                  className={({ isActive }) =>
                    `text-xs tracking-[0.15em] uppercase transition-colors ${
                      isActive
                        ? 'font-medium text-espresso underline decoration-taupe underline-offset-8'
                        : 'text-taupe-dark hover:text-espresso'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev)
                  setMobileMenuOpen(false)
                }}
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full text-espresso transition-colors hover:bg-beige"
                aria-label="Toggle product search"
                aria-expanded={searchOpen}
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>

              <span
                className="hidden items-center gap-1.5 text-[11px] tracking-[0.14em] text-taupe-dark uppercase sm:inline-flex"
                title="Serving US, UAE, UK, Europe & International"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                INTL
              </span>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen((prev) => !prev)
                  setSearchOpen(false)
                }}
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md text-espresso transition-colors hover:bg-beige md:hidden"
                aria-expanded={mobileMenuOpen}
                aria-label={
                  mobileMenuOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
                }
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          {searchOpen && (
            <div className="border-t border-sand py-3">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center gap-2 sm:gap-3"
              >
                <Search
                  className="h-4 w-4 shrink-0 text-taupe"
                  aria-hidden="true"
                />
                <label htmlFor="header-search" className="sr-only">
                  Search curated products
                </label>
                <input
                  id="header-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search lamps, stoneware, smart home..."
                  autoFocus
                  className="min-h-[44px] min-w-0 flex-1 bg-transparent text-sm text-espresso placeholder:text-taupe-light focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[44px] shrink-0 cursor-pointer bg-espresso px-4 text-[11px] font-medium tracking-[0.14em] text-cream uppercase transition-colors hover:bg-espresso-soft"
                >
                  Search
                </button>
              </form>
            </div>
          )}

          {/* Smooth Mobile Drawer */}
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
              mobileMenuOpen
                ? 'grid-rows-[1fr] opacity-100'
                : 'pointer-events-none grid-rows-[0fr] opacity-0'
            }`}
            aria-hidden={!mobileMenuOpen}
          >
            <nav aria-label="Mobile" className="overflow-hidden">
              <ul className="flex flex-col border-t border-sand py-3">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === ROUTES.HOME}
                      tabIndex={mobileMenuOpen ? 0 : -1}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[44px] items-center justify-between border-b border-sand/50 px-1 text-xs tracking-[0.16em] uppercase transition-colors last:border-b-0 ${
                          isActive
                            ? 'font-medium text-espresso'
                            : 'text-taupe-dark hover:text-espresso'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </PageContainer>
      </div>
    </header>
  )
}
