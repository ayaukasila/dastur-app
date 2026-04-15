import { stageColors, stageLabels } from '../constants/stages'

export default function StageBadge({ stage }) {
  const color = stageColors[stage] || stageColors.custom
  const label = stageLabels[stage] || stage

  return (
    <span className="stage-badge" style={{ background: `${color}18`, color, borderColor: `${color}35` }}>
      {label}
    </span>
  )
}
