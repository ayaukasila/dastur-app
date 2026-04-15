import { Link, Navigate, useParams } from 'react-router-dom'
import { customTraditions } from '../data/customTraditions'

export default function CustomDetail() {
  const { slug } = useParams()
  const item = customTraditions.find((i) => i.slug === slug)
  if (!item) return <Navigate to="/customs" replace />

  return (
    <div className="container page">
      <div className="breadcrumbs"><Link to="/">Главная</Link> / <Link to="/customs">Обычаи</Link> / {item.title}</div>
      <article className="section-card">
        <h1>{item.title}</h1>
        <h2>{item.titleRu}</h2>
        <p>{item.history}</p>
        {item.meaning && <p><strong>Смысл:</strong> {item.meaning}</p>}
      </article>
    </div>
  )
}
