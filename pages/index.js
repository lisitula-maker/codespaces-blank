import Link from 'next/link'
import { useRouter } from 'next/router'
import { t } from '../lib/translate'

export default function Home() {
  const { locale } = useRouter()
  return (
    <main className="container">
      <h1 className="text-3xl font-bold mb-4">{t('siteTitle', locale)}</h1>
      <p className="mb-6">{t('toolsIntro', locale)}</p>

      <ul className="space-y-2">
        <li>
          <Link href="/calculators">
            <a className="text-blue-600 hover:underline">{t('calculators', locale)} (1RM, porcentajes, DOTS/Wilks)</a>
          </Link>
        </li>
        <li>
          <a className="text-gray-700">Biblioteca de programas (próximamente)</a>
        </li>
        <li>
          <Link href="/articles">
            <a className="text-gray-700">{t('articles', locale)} (próximamente)</a>
          </Link>
        </li>
      </ul>
    </main>
  )
}
