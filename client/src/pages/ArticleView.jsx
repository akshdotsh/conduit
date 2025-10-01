import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { marked } from 'marked'

function useArticle(slug) {
  const [article, setArticle] = useState(null)
  useEffect(() => {
    fetch(`/api/articles/${slug}`).then((r) => r.json()).then(setArticle)
  }, [slug])
  return [article, setArticle]
}

export default function ArticleView() {
  const { slug } = useParams()
  const [article, setArticle] = useArticle(slug)
  const [recs, setRecs] = useState([])
  const [comments, setComments] = useState([])
  const [commentBody, setCommentBody] = useState('')
  const { token, user } = useAuth()

  useEffect(() => {
    if (!slug) return
    // increment view count when viewed
    fetch(`/api/articles/${slug}/viewed`, { method: 'POST' })
      .then((r) => r.json())
      .then((v) => setArticle((a) => (a ? { ...a, viewcount: v.viewcount } : a)))
    fetch(`/api/articles/${slug}/recommendations`).then((r) => r.json()).then(setRecs)
    fetch(`/api/articles/${slug}/comments`).then((r) => r.json()).then(setComments)
  }, [slug])

  if (!article) return <div>Loading...</div>
  return (
    <div>
      <h2>{article.title}</h2>
      <div style={{ fontSize: 12, opacity: 0.7 }}>
        {article.category?.name || 'Uncategorized'} • {article.viewcount} views
      </div>
      {user && article.author && String(article.author?._id || article.author) === String(user.id) && (
        <div style={{ marginTop: 12, display:'flex', gap:8 }}>
          <a className="btn" href={`/article/new?edit=${article.slug}`}>Edit</a>
          <button className="btn" onClick={()=>{ if(confirm('Delete article?')){ fetch(`/api/articles/${slug}`, { method:'DELETE', headers:{ Authorization:'Bearer '+token } }).then(()=>{ window.location.href='/' }) } }}>Delete</button>
        </div>
      )}
      <div dangerouslySetInnerHTML={{ __html: marked.parse(article.body || '') }} />
      <div style={{ marginTop: 16 }}>
        <strong>Tags:</strong> {article.tags?.join(', ') || '—'}
      </div>
      <div style={{ marginTop: 24 }}>
        <h3>Recommendations</h3>
        <ul>
          {recs.map((r) => (
            <li key={r._id}>{r.title} — {r.viewcount} views</li>
          ))}
        </ul>
      </div>
      <div style={{ marginTop: 24 }}>
        <h3>Comments</h3>
        {token && (
          <form onSubmit={(e)=>{e.preventDefault(); fetch(`/api/articles/${slug}/comments`, { method:'POST', headers:{'Content-Type':'application/json', Authorization: 'Bearer ' + token}, body: JSON.stringify({ body: commentBody })}).then((r)=>r.json()).then((c)=>{ setComments((cs)=>[c, ...cs]); setCommentBody('') })}} style={{ display:'grid', gap:8, maxWidth:600 }}>
            <textarea placeholder="Write a comment..." rows={3} value={commentBody} onChange={(e)=>setCommentBody(e.target.value)} />
            <button className="btn" type="submit">Post Comment</button>
          </form>
        )}
        <ul>
          {comments.map((c)=> (
            <li key={c._id} className="panel" style={{ marginTop: 8 }}>
              <div className="muted" style={{ fontSize: 12 }}>{new Date(c.createdAt).toLocaleString()}</div>
              <div style={{ whiteSpace: 'pre-wrap' }}>{c.body}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}


