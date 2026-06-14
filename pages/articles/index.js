import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import Link from 'next/link'

export default function Articles({ articles }) {
  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Artículos</h1>
      <ul className="space-y-4">
        {articles.map(a => (
          <li key={a.slug} className="bg-white p-4 rounded shadow">
            <Link href={`/articles/${a.slug}`}>
              <a className="text-lg font-semibold text-blue-600 hover:underline">{a.data.title}</a>
            </Link>
            <p className="text-sm text-gray-600">{a.data.author} — {a.data.date}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}

export async function getStaticProps() {
  const articlesDir = path.join(process.cwd(), 'content', 'articles')
  const filenames = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'))
  const articles = filenames.map(fname => {
    const slug = fname.replace(/\.md$/, '')
    const raw = fs.readFileSync(path.join(articlesDir, fname), 'utf8')
    const data = matter(raw).data
    return { slug, data }
  })

  return { props: { articles } }
}
