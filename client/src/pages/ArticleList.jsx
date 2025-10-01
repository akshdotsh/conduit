import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ArticleCard from '../components/ArticleCard.jsx'

export default function ArticleList() {
  const [data, setData] = useState({ items: [], count: 0 })
  const [categories, setCategories] = useState([])
  const [filters, setFilters] = useState({ category: '', q: '' })

  useEffect(() => {
    fetch('/api/categories').then((r) => r.json()).then(setCategories)
  }, [])

  useEffect(() => {
    const params = new URLSearchParams()
    if (filters.category) params.set('category', filters.category)
    if (filters.q) params.set('q', filters.q)
    fetch('/api/articles?' + params.toString())
      .then((r) => r.json())
      .then(setData)
  }, [filters])

  return (
    <div>
      <div className="panel" style={{ marginBottom: 16, textAlign: 'center' }}>
        <div style={{ fontSize: 28, fontWeight: 700 }}>conduit</div>
        <div className="muted">A place to share your knowledge.</div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <select
          value={filters.category}
          onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option value={c._id} key={c._id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          placeholder="Search title..."
          value={filters.q}
          onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
        />
      </div>
      <div className="grid">
        {data.items.map((a) => (
          <ArticleCard key={a._id} article={a} />
        ))}
      </div>
    </div>
  )
}


