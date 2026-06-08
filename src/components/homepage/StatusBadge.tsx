/**
 * StatusBadge — Shows obra status with calendar icon
 */

import { getStatusColor, getStatusLabel } from '../../utils/formatters'
import type { StatusObra } from '../../types/api'

interface StatusBadgeProps {
  status: StatusObra | null | undefined
  className?: string
}

export default function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const color = getStatusColor(status)
  const label = getStatusLabel(status)

  return (
    <span
      className={`status-badge ${className}`}
      style={{ '--badge-color': color } as React.CSSProperties}
      aria-label={`Status: ${label}`}
    >
      {/* Calendar icon */}
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <rect x="1" y="2" width="10" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M1 5h10" stroke="currentColor" strokeWidth="1.2" />
        <path d="M4 1v2M8 1v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      {label}
    </span>
  )
}
