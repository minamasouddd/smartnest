import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { PageContainer } from '@/components/ui/PageContainer'

export default function NotFoundPage() {
  return (
    <PageContainer className="py-16 sm:py-24">
      <h1 className="font-serif text-3xl text-espresso sm:text-4xl">
        Page not found
      </h1>
      <Link
        to={ROUTES.HOME}
        className="mt-6 inline-flex items-center gap-2 text-sm text-taupe-dark transition-colors hover:text-espresso"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Return home
      </Link>
    </PageContainer>
  )
}
