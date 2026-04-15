import { useState } from 'react'

const tabs = [
  { id: 'south', label: 'Юг' },
  { id: 'north', label: 'Север' },
  { id: 'west', label: 'Запад' },
  { id: 'east', label: 'Восток' },
]

export default function RegionTabs({ regionalVariations }) {
  const [active, setActive] = useState('south')
  return (
    <div className="region-tabs-wrap">
      <div className="region-tabs">
        {tabs.map((tab) => (
          <button key={tab.id} className={active === tab.id ? 'active' : ''} onClick={() => setActive(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>
      <p>{regionalVariations?.[active]}</p>
    </div>
  )
}
