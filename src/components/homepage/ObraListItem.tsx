/**
 * ObraListItem — Single row in the obras sidebar list
 */

import type { ObraListItem as ObraType } from '../../types/api'
import IecBadge from './IecBadge'
import StatusBadge from './StatusBadge'
import { truncate } from '../../utils/formatters'

interface ObraListItemProps {
  obra: ObraType
  isSelected: boolean
  onClick: (id: string) => void
}

export default function ObraListItem({ obra, isSelected, onClick }: ObraListItemProps) {
  return (
    <li
      className={`obra-list-item ${isSelected ? 'obra-list-item--selected' : ''}`}
      role="option"
      aria-selected={isSelected}
    >
      <button
        className="obra-list-item-btn"
        onClick={() => onClick(obra.id)}
        aria-label={`Ver obra: ${obra.nome}`}
      >
        {/* Name */}
        <span className="obra-list-item-name">
          {truncate(obra.nome, 60)}
        </span>

        {/* Badges */}
        <span className="obra-list-item-badges">
          <IecBadge score={obra.iec_score} />
          <StatusBadge status={obra.status} />
        </span>
      </button>
    </li>
  )
}
