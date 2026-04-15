import { Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { customTraditions } from '../data/customTraditions'
import { traditions } from '../data/traditions'

export default function HomePage() {
  const rec = traditions.filter((item) => ['nauryzmeiramy', 'betashar', 'besik-toy'].includes(item.slug))
  const customCount = customTraditions.length

  return (
    <>
      <section className="hero-home">
        <div className="container hero-center">
          <h1>Дәстүр энциклопедиясы</h1>
          <p>История, корни и смысл казахских традиций</p>
          <div className="searchbar"><Search size={18} /><input placeholder="Найти традицию..." /></div>
          <small>{traditions.length} традиций · {customCount} обычаев · 7 этапов жизни</small>
        </div>
      </section>
      <section className="container page">
        <h2>Жизненная лента</h2>
        <div className="timeline-strip">
          {['Рождение', 'Детство', 'Юность', 'Семья', 'Зрелость', 'Старость', 'Уход'].map((i) => <span key={i}>{i}</span>)}
        </div>
        <h2>Рекомендуемые</h2>
        <div className="traditions-grid">
          {rec.map((item) => <article key={item.slug} className="tradition-card"><h3>{item.title}</h3><small>{item.titleRu}</small><p>{item.shortDesc}</p><Link to={`/traditions/${item.slug}`}>Подробнее</Link></article>)}
        </div>
        <div className="custom-cats">
          <h2>Обычаи вне хронологии</h2>
          <div className="chips"><Link to="/customs">Гостеприимство</Link><Link to="/customs">Взаимопомощь</Link><Link to="/customs">Запреты</Link><Link to="/customs">Игры</Link></div>
        </div>
        <div className="split-two">
          <div><h3>Сайт</h3><p>Что это такое и откуда: история, смысл и корни.</p></div>
          <div><h3>Приложение</h3><p>Как провести обряд: практика, покупки, услуги и регион.</p></div>
        </div>
      </section>
    </>
  )
}
