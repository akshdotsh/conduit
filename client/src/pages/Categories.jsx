import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Categories(){
  const [items, setItems] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const { token } = useAuth()

  function load(){
    fetch('/api/categories').then(r=>r.json()).then(setItems)
  }
  useEffect(()=>{ load() }, [])

  function add(e){
    e.preventDefault()
    fetch('/api/categories', { method:'POST', headers:{'Content-Type':'application/json', Authorization: token ? 'Bearer '+token : undefined}, body: JSON.stringify({ name, description })})
      .then(r=>r.json()).then(()=>{ setName(''); setDescription(''); load() })
  }

  return (
    <div>
      <h2>Categories</h2>
      <form onSubmit={add} className="panel" style={{ display:'grid', gap:8, maxWidth:480, marginBottom:16 }}>
        <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} required />
        <input placeholder="Description" value={description} onChange={(e)=>setDescription(e.target.value)} />
        <button className="btn" type="submit">Add Category</button>
      </form>
      <div className="grid">
        {items.map(c => (
          <div key={c._id} className="panel">
            <div style={{ fontWeight:600 }}>{c.name}</div>
            <div className="muted" style={{ fontSize:12 }}>{c.description}</div>
          </div>
        ))}
      </div>
    </div>
  )
}


