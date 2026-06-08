/**
 * ObraSummaryCard — Compact card shown after selecting an obra
 * Shows key info with a "Ver Informações Completas" button
 */

import { ArrowLeft, Bookmark, BookmarkCheck, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAppStore } from '../../store/appStore'
import IecBadge from './IecBadge'
import StatusBadge from './StatusBadge'
import { formatDate, formatPercent } from '../../utils/formatters'

export default function ObraSummaryCard() {
  const selectedObraId = useAppStore((s) => s.selectedObraId)
  const obras = useAppStore((s) => s.obras)
  const detalheLoading = useAppStore((s) => s.detalheLoading)
  const setPanelMode = useAppStore((s) => s.setPanelMode)
  const setSelectedObraId = useAppStore((s) => s.setSelectedObraId)
  const addFavorite = useAppStore((s) => s.addFavorite)
  const removeFavorite = useAppStore((s) => s.removeFavorite)
  const isFavorite = useAppStore((s) => s.isFavorite)

  // Get obra from list (detalhe may still be loading)
  const obra = obras.find((o) => o.id === selectedObraId)

  if (!obra) return null

  const favorited = isFavorite(obra.id)

  function handleBack() {
    setSelectedObraId(null)
    setPanelMode(null)
  }

  function handleViewFull() {
    setPanelMode('detail')
  }

  function handleFavorite() {
    if (favorited) removeFavorite(obra!.id)
    else addFavorite(obra!)
  }

  return (
    <motion.aside
      className="summary-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      role="complementary"
      aria-label={`Resumo da obra: ${obra.nome}`}
    >
      {/* Top row */}
      <div className="summary-card-header">
        <button className="summary-back-btn" onClick={handleBack} aria-label="Voltar à lista">
          <ArrowLeft size={14} aria-hidden="true" />
          Voltar
        </button>
        <button
          className="summary-fav-btn"
          onClick={handleFavorite}
          aria-label={favorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          {favorited ? (
            <BookmarkCheck size={18} aria-hidden="true" />
          ) : (
            <Bookmark size={18} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Title + badges */}
      <h2 className="summary-title">{obra.nome}</h2>
      <div className="summary-badges">
        <IecBadge score={obra.iec_score} />
        <StatusBadge status={obra.status} />
      </div>

      <hr className="summary-divider" />

      {/* Key fields */}
      <dl className="summary-fields">
        {obra.latitude && (
          <div className="summary-field">
            <dt>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M6 1C4.07 1 2.5 2.57 2.5 4.5C2.5 7.25 6 11 6 11C6 11 9.5 7.25 9.5 4.5C9.5 2.57 7.93 1 6 1Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="6" cy="4.5" r="1.25" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              Endereço
            </dt>
            <dd>Macaé - RJ</dd>
          </div>
        )}

        {obra.data_fim_prevista && (
          <div className="summary-field">
            <dt>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <rect
                  x="1"
                  y="2"
                  width="10"
                  height="9"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path d="M1 5h10" stroke="currentColor" strokeWidth="1.2" />
                <path d="M4 1v2M8 1v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Prazo
            </dt>
            <dd>{formatDate(obra.data_fim_prevista)}</dd>
          </div>
        )}

        {obra.percentual_fisico !== null && (
          <div className="summary-field summary-field--progress">
            <dt>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M6 3v3l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Progresso
            </dt>
            <dd className="progress-value">{formatPercent(obra.percentual_fisico)}</dd>
            <div className="progress-bar" role="progressbar" aria-valuenow={obra.percentual_fisico} aria-valuemin={0} aria-valuemax={100}>
              <div
                className="progress-fill"
                style={{ width: `${Math.min(obra.percentual_fisico ?? 0, 100)}%` }}
              />
            </div>
          </div>
        )}
      </dl>

      {/* Full info button */}
      <button
        className="summary-full-btn"
        onClick={handleViewFull}
        disabled={detalheLoading}
        aria-label="Ver informações completas da obra"
      >
        {detalheLoading ? (
          'Carregando...'
        ) : (
          <>
            Ver Informações Completas
            <ExternalLink size={14} aria-hidden="true" />
          </>
        )}
      </button>
    </motion.aside>
  )
}
