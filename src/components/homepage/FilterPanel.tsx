/**
 * FilterPanel — Overlay panel for filtering obras
 * Opens as a full-screen overlay with blurred backdrop
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useAppStore } from '../../store/appStore'
import type { StatusObra } from '../../types/api'

const STATUS_OPTIONS: { value: StatusObra; label: string }[] = [
  { value: 'planejada', label: 'Planejada' },
  { value: 'em_execucao', label: 'Em Execução' },
  { value: 'concluida', label: 'Concluída' },
  { value: 'paralisada', label: 'Paralisada' },
  { value: 'cancelada', label: 'Cancelada' },
  { value: 'inacabada', label: 'Inacabada' },
]

export default function FilterPanel() {
  const filterPanelOpen = useAppStore((s) => s.filterPanelOpen)
  const setFilterPanelOpen = useAppStore((s) => s.setFilterPanelOpen)
  const filters = useAppStore((s) => s.filters)
  const setFilters = useAppStore((s) => s.setFilters)
  const resetFilters = useAppStore((s) => s.resetFilters)

  const [valorMinInput, setValorMinInput] = useState(
    filters.valor_minimo ? String(filters.valor_minimo) : '',
  )

  function handleClose() {
    setFilterPanelOpen(false)
  }

  function handleApply() {
    const valorMin = valorMinInput ? parseFloat(valorMinInput) : undefined
    setFilters({ valor_minimo: valorMin })
    setFilterPanelOpen(false)
  }

  function handleReset() {
    resetFilters()
    setValorMinInput('')
  }

  return (
    <AnimatePresence>
      {filterPanelOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="overlay-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            className="filter-panel"
            initial={{ opacity: 0, y: -32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Filtrar obras"
          >
            {/* Header */}
            <div className="filter-header">
              <h2 className="filter-title">Filtrar Obras</h2>
              <button
                className="filter-close"
                onClick={handleClose}
                aria-label="Fechar painel de filtros"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Status filter */}
            <div className="filter-section">
              <label className="filter-label">Status da obra</label>
              <div className="filter-chips" role="group" aria-label="Filtrar por status">
                <button
                  className={`filter-chip ${!filters.situacao ? 'filter-chip--active' : ''}`}
                  onClick={() => setFilters({ situacao: undefined })}
                  aria-pressed={!filters.situacao}
                >
                  Todos
                </button>
                {STATUS_OPTIONS.map((s) => (
                  <button
                    key={s.value}
                    className={`filter-chip ${filters.situacao === s.value ? 'filter-chip--active' : ''}`}
                    onClick={() => setFilters({ situacao: s.value })}
                    aria-pressed={filters.situacao === s.value}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="filter-section">
              <label className="filter-label">Filtros especiais</label>
              <div className="filter-toggles">
                <FilterToggle
                  label="Apenas com localização"
                  checked={filters.apenas_com_coordenadas}
                  onChange={(v) => setFilters({ apenas_com_coordenadas: v })}
                />
                <FilterToggle
                  label="Apenas com inconsistências"
                  checked={filters.apenas_inconsistencias}
                  onChange={(v) => setFilters({ apenas_inconsistencias: v })}
                />
              </div>
            </div>

            {/* Valor mínimo */}
            <div className="filter-section">
              <label htmlFor="valor-min" className="filter-label">
                Valor mínimo (R$)
              </label>
              <input
                id="valor-min"
                type="number"
                className="filter-input"
                placeholder="Ex: 500000"
                value={valorMinInput}
                onChange={(e) => setValorMinInput(e.target.value)}
                min="0"
                step="10000"
              />
            </div>

            {/* Actions */}
            <div className="filter-actions">
              <button className="filter-btn-reset" onClick={handleReset}>
                Limpar filtros
              </button>
              <button className="filter-btn-apply" onClick={handleApply}>
                Aplicar filtros
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function FilterToggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="filter-toggle-row">
      <span className="filter-toggle-label">{label}</span>
      <button
        role="switch"
        aria-checked={checked}
        className={`filter-toggle ${checked ? 'filter-toggle--on' : ''}`}
        onClick={() => onChange(!checked)}
        aria-label={label}
      >
        <span className="filter-toggle-thumb" />
      </button>
    </div>
  )
}
