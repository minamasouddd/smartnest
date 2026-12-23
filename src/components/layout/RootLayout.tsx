import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { PageContainer } from '@/components/ui/PageContainer'

function PageFallback() {
  return (
    <PageContainer className="py-16">
      <div className="h-6 w-36 animate-pulse rounded bg-beige" />
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="aspect-[4/5] animate-pulse bg-beige" />
        <div className="aspect-[4/5] animate-pulse bg-beige" />
        <div className="aspect-[4/5] animate-pulse bg-beige" />
        <div className="aspect-[4/5] animate-pulse bg-beige" />
      </div>
    </PageContainer>
  )
}

export function RootLayout() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, search])

  return (
    <div className="flex min-h-dvh flex-col bg-cream text-espresso">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
