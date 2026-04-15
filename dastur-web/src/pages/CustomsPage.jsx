import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { customGroupLabels, customTraditions } from '../data/customTraditions'

export default function CustomsPage() {
  const [group, setGroup] = useState('all')
  const groups = Object.keys(customGroupLabels)
  const list = useMemo(() => (group === 'all' ? customTraditions : customTraditions.filter((item) => item.customGroup === group)), [group])

  return (
    <div className="container page">
      <h1>Обычаи</h1>
      <div className="chips">
        <button className={group === 'all' ? 'active' : ''} onClick={() => setGroup('all')}>Все</button>
        {groups.map((key) => <button key={key} className={group === key ? 'active' : ''} onClick={() => setGroup(key)}>{customGroupLabels[key]}</button>)}
      </div>
      <div className="custom-list">
        {list.map((item) => (
          <article key={item.slug} className="custom-item">
            <h3>{item.title} <span>{item.titleRu}</span></h3>
            <p>{item.history}</p>
            <Link to={`/customs/${item.slug}`}>Открыть статью</Link>
          </article>
        ))}
      </div>
    </div>
  )
}
