import Link from 'next/link'
import { useRouter } from 'next/router'
import { t } from '../lib/translate'

export default function Nav() {
  const { locale, asPath } = useRouter()
  const other = locale === 'es' ? 'en' : 'es'
  return (
    <nav className="bg-white shadow">
      <div className="container flex items-center justify-between p-4">
        <div className="flex items-center space-x-4">
          <Link href="/">
            <a className="font-bold">{t('siteTitle', locale)}</a>
          </Link>
          <Link href="/calculators"><a className="text-sm text-gray-600">{t('calculators', locale)}</a></Link>
          <Link href="/programs"><a className="text-sm text-gray-600">Programs</a></Link>
          <Link href="/articles"><a className="text-sm text-gray-600">{t('articles', locale)}</a></Link>
          <Link href="/comparator"><a className="text-sm text-gray-600">Comparator</a></Link>
        </div>
        <div>
          <Link href={asPath} locale={other}><a className="text-sm text-blue-600">{other.toUpperCase()}</a></Link>
        </div>
      </div>
    </nav>
  )
}
