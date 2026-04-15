import { Link } from 'react-router-dom'

export default function ArticleSidebar({ anchors, relatedTraditions, relatedServices }) {
  return (
    <aside className="article-sidebar">
      <div className="sidebar-card">
        <h4>В статье</h4>
        <ul>{anchors.map((a) => <li key={a.id}><a href={`#${a.id}`}>{a.label}</a></li>)}</ul>
      </div>
      <div className="sidebar-card">
        <h4>Связанные традиции</h4>
        <ul>{relatedTraditions.map((t) => <li key={t.slug}><Link to={`/traditions/${t.slug}`}>{t.title}</Link></li>)}</ul>
      </div>
      <div className="sidebar-card">
        <h4>Нужно для обряда</h4>
        <ul>{relatedServices.map((service) => <li key={service}>{service}</li>)}</ul>
      </div>
      <a className="app-btn" href="https://apps.apple.com" target="_blank" rel="noreferrer">Открыть в приложении</a>
    </aside>
  )
}
