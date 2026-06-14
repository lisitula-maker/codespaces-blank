import fs from 'fs'
import path from 'path'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' })
  const { title, author, lang, content, key } = req.body || {}
  const adminKey = process.env.NEXT_ADMIN_KEY || ''
  if (!adminKey) return res.status(500).json({ message: 'Admin key not configured on server' })
  if (key !== adminKey) return res.status(401).json({ message: 'Invalid admin key' })

  if (!title || !content) return res.status(400).json({ message: 'Missing title or content' })

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  const filename = `${slug}.md`
  const dir = path.join(process.cwd(), 'content', 'articles')
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  const front = `---\ntitle: "${title}"\nauthor: "${author}"\nlang: "${lang}"\ndate: "${new Date().toISOString().split('T')[0]}"\n---\n\n`
  fs.writeFileSync(path.join(dir, filename), front + content, 'utf8')
  return res.status(200).json({ message: 'Artículo subido', slug })
}
