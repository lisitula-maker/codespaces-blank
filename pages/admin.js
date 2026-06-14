import { useState } from 'react'

import { useRouter } from 'next/router'
import { t } from '../lib/translate'

export default function Admin() {
  const { locale } = useRouter()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('Admin')
  const [lang, setLang] = useState('es')
  const [content, setContent] = useState('')
  const [key, setKey] = useState('')
  const [msg, setMsg] = useState('')

  async function submit(e) {
    e.preventDefault()
    const body = { title, author, lang, content, key }
    const res = await fetch('/api/admin/upload', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const j = await res.json()
    setMsg(j.message || 'done')
  }

  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">{t('adminUpload', locale)}</h1>
      <form onSubmit={submit} className="space-y-3 bg-white p-4 rounded shadow">
        <div>
          <label className="block text-sm">Clave admin</label>
          <input className="w-full border p-2 rounded" value={key} onChange={e => setKey(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">Título</label>
          <input className="w-full border p-2 rounded" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">Autor</label>
          <input className="w-full border p-2 rounded" value={author} onChange={e => setAuthor(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">Idioma</label>
          <select className="w-full border p-2 rounded" value={lang} onChange={e => setLang(e.target.value)}>
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Contenido (Markdown)</label>
          <textarea className="w-full border p-2 rounded h-48" value={content} onChange={e => setContent(e.target.value)} />
        </div>
        <div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">{t('submit', locale)}</button>
        </div>
        {msg && <p className="text-sm text-green-600">{msg}</p>}
      </form>
    </main>
  )
}
