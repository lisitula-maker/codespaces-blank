import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'

export default function Article({ content, data }) {
  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-2">{data.title}</h1>
      <p className="text-sm text-gray-600 mb-4">{data.author} — {data.date}</p>
      <article className="prose max-w-none" dangerouslySetInnerHTML={{ __html: content }} />
    </main>
  )
}

export async function getStaticPaths() {
  const articlesDir = path.join(process.cwd(), 'content', 'articles')
  const filenames = fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'))
  const paths = filenames.map(f => ({ params: { slug: f.replace(/\.md$/, '') } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
  const filePath = path.join(process.cwd(), 'content', 'articles', `${params.slug}.md`)
  const raw = fs.readFileSync(filePath, 'utf8')
  const parsed = matter(raw)
  const content = marked(parsed.content)
  return { props: { content, data: parsed.data } }
}
