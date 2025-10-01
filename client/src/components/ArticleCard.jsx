import { Link } from 'react-router-dom'

export default function ArticleCard({ article }) {
  return (
    <div className="panel">
      <Link to={`/article/${article.slug}`} style={{ fontWeight: 600 }}>{article.title}</Link>
      <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>
        {article.category?.name || 'Uncategorized'} • {article.viewcount} views
      </div>
      {article.tags?.length ? (
        <div className="tags" style={{ marginTop: 10 }}>
          {article.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      ) : null}
    </div>
  )
}


