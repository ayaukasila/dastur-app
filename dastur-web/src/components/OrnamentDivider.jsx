export default function OrnamentDivider({ color = '#C9A84C' }) {
  return (
    <svg width="100%" height="28" viewBox="0 0 600 28" preserveAspectRatio="xMidYMid meet">
      <line x1="0" y1="14" x2="255" y2="14" stroke={color} strokeWidth="0.75" opacity="0.4" />
      <polygon points="268,6 280,14 268,22 256,14" fill="none" stroke={color} strokeWidth="1.2" />
      <rect x="274" y="10" width="8" height="8" transform="rotate(45 278 14)" fill={color} opacity="0.5" />
      <polygon points="292,6 304,14 292,22 280,14" fill="none" stroke={color} strokeWidth="1.2" />
      <line x1="305" y1="14" x2="600" y2="14" stroke={color} strokeWidth="0.75" opacity="0.4" />
    </svg>
  )
}
