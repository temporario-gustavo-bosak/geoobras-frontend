/**
 * IecBadge — Shows the IEC score label with appropriate color
 */

import { getIecColor, getIecLabel } from '../../utils/formatters'

interface IecBadgeProps {
  score: number | null | undefined
  className?: string
}

export default function IecBadge({ score, className = '' }: IecBadgeProps) {
  const color = getIecColor(score)
  const label = getIecLabel(score)

  return (
    <span
      className={`iec-badge ${className}`}
      style={{ '--badge-color': color } as React.CSSProperties}
      aria-label={`Índice de Eficiência: ${label}`}
    >
      {/* Bar chart icon */}
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <rect x="0" y="7" width="3" height="5" rx="0.5" fill="currentColor" />
        <rect x="4.5" y="4" width="3" height="8" rx="0.5" fill="currentColor" />
        <rect x="9" y="1" width="3" height="11" rx="0.5" fill="currentColor" />
      </svg>
      {label}
    </span>
  )
}
