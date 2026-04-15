import { useState } from 'react'
import { stageLabels } from '../constants/stages'
import { traditions } from '../data/traditions'

export default function LifeCyclePage() {
  const stages = Object.entries(stageLabels).filter(([k]) => k !== 'holiday' && k !== 'custom')
  const [open, setOpen] = useState(stages[0][0])

  return (
    <div className="container page">
      <h1>Этапы жизни</h1>
      <div className="timeline-vertical">
        {stages.map(([key, label]) => (
          <div key={key} className="timeline-node">
            <button onClick={() => setOpen(open === key ? '' : key)}>{label}</button>
            {open === key && (
              <div className="timeline-content">
                {traditions.filter((t) => t.stage === key).map((item) => (
                  <p key={item.slug}><strong>{item.title}</strong> — {item.shortDesc}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
