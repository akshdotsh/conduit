import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ArticleForm() {
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({ title: '', body: '', tags: '', category: '' })
  const navigate = useNavigate()
  const { token } = useAuth()
  const [sp] = useSearchParams()
  const editSlug = sp.get('edit')
  const isEdit = useMemo(()=>!!editSlug, [editSlug])

  useEffect(() => {
    fetch('/api/categories').then((r) => r.json()).then(setCategories)
    if (editSlug) {
      fetch('/api/articles/' + editSlug).then(r=>r.json()).then((a)=>{
        setForm({ title:a.title || '', body:a.body || '', tags:(a.tags||[]).join(', '), category:a.category?._id || '' })
      })
    }
  }, [])

  function submit(e) {
    e.preventDefault()
    const payload = {
      title: form.title,
      body: form.body,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      category: form.category || undefined
    }
    const url = isEdit ? '/api/articles/'+editSlug : '/api/articles'
    const method = isEdit ? 'PUT' : 'POST'
    fetch(url, { method, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, body: JSON.stringify(payload) })
      .then((r) => r.json())
      .then((a) => navigate(`/article/${a.slug || editSlug}`))
  }

  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 8, maxWidth: 640 }}>
      <h2>{isEdit ? 'Edit Article' : 'New Article'}</h2>
      <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
      <textarea placeholder="Body" rows={8} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} required />
      <input placeholder="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
      <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
        <option value="">No category</option>
        {categories.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </select>
      <button type="submit">Create</button>
    </form>
  )
}


