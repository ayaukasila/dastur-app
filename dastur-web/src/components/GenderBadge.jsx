import { Users } from 'lucide-react'

export default function GenderBadge({ gender }) {
  if (!gender) return null
  const map = {
    male: { label: 'Для мужчин', color: '#4A7FA5' },
    female: { label: 'Для женщин', color: '#B05882' },
    both: { label: 'Для всех', color: '#6B5BA0' },
  }

  const { label, color } = map[gender] || map.both

  return (
    <span className="gender-badge" style={{ color }}>
      <Users size={14} />
      {label}
    </span>
  )
}
