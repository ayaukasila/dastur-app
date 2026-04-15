import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import GenderBadge from '../components/GenderBadge'
import StageBadge from '../components/StageBadge'
import { stageLabels } from '../constants/stages'
import { traditions } from '../data/traditions'

export default function TraditionsPage() {
  const [stage, setStage] = useState('all')
  const stageKeys = Object.keys(stageLabels).filter((key) => key !== 'custom')
  const list = useMemo(() => (stage === 'all' ? traditions : traditions.filter((item) => item.stage === stage)), [stage])

  return (
    <div className="container page">
      <h1>Традиции</h1>
      <div className="chips">
        <button className={stage === 'all' ? 'active' : ''} onClick={() => setStage('all')}>Все</button>
        {stageKeys.map((key) => (
          <button key={key} className={stage === key ? 'active' : ''} onClick={() => setStage(key)}>{stageLabels[key]}</button>
        ))}
      </div>
      <div className="traditions-grid">
        {list.map((item) => (
          <article key={item.slug} className="tradition-card">
            <div className={`stage-line ${item.stage}`} />
            <div className="card-meta"><StageBadge stage={item.stage} /><GenderBadge gender={item.gender} /></div>
            <h3>{item.title}</h3>
            <small>{item.titleRu}</small>
            <p>{item.shortDesc}</p>
            <Link to={`/traditions/${item.slug}`}>Читать статью</Link>
          </article>
        ))}
      </div>
    </div>
  )
}
