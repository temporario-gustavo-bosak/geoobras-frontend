/**
 * FavoritesPanel — Overlay showing saved obras for quick access
 */

import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, Bookmark } from 'lucide-react'
import { useAppStore } from '../../store/appStore'
import IecBadge from './IecBadge'
import StatusBadge from './StatusBadge'
import { truncate } from '../../utils/formatters'

export default function FavoritesPanel() {
  const favoritesPanelOpen = useAppStore((s) => s.favoritesPanelOpen)
  const setFavoritesPanelOpen = useAppStore((s) => s.setFavoritesPanelOpen)
  const favorites = useAppStore((s) => s.favorites)
  const removeFavorite = useAppStore((s) => s.removeFavorite)
  const setSelectedObraId = useAppStore((s) => s.setSelectedObraId)
  const setPanelMode = useAppStore((s) => s.setPanelMode)

  function handleClose() {
    setFavoritesPanelOpen(false)
  }

  function handleSelectObra(id: string) {
    setSelectedObraId(id)
    setPanelMode('summary')
    setFavoritesPanelOpen(false)
  }

  return (
    <AnimatePresence>
      {favoritesPanelOpen && (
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
            className="favorites-panel"
            initial={{ opacity: 0, y: -32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Obras favoritas"
          >
            {/* Header */}
            <div className="filter-header">
              <h2 className="filter-title">
                Favoritos
                <span className="fav-count">{favorites.length}</span>
              </h2>
              <button
                className="filter-close"
                onClick={handleClose}
                aria-label="Fechar favoritos"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Empty state */}
            {favorites.length === 0 && (
              <div className="fav-empty" role="status">
                <span aria-hidden="true">
                  <Bookmark size={32} aria-hidden="true" />
                </span>
                <p>Nenhuma obra salva ainda.</p>
                <p>Clique no ícone de favorito em uma obra para salvá-la aqui.</p>
              </div>
            )}

            {/* List */}
            {favorites.length > 0 && (
              <ul className="obra-list" role="list" aria-label="Obras favoritas">
                {favorites.map((obra) => (
                  <li key={obra.id} className="obra-list-item fav-item">
                    <button
                      className="obra-list-item-btn"
                      onClick={() => handleSelectObra(obra.id)}
                      aria-label={`Ver obra favorita: ${obra.nome}`}
                    >
                      <span className="obra-list-item-name">{truncate(obra.nome, 55)}</span>
                      <span className="obra-list-item-badges">
                        <IecBadge score={obra.iec_score} />
                        <StatusBadge status={obra.status} />
                      </span>
                    </button>
                    <button
                      className="fav-remove-btn"
                      onClick={() => removeFavorite(obra.id)}
                      aria-label={`Remover ${obra.nome} dos favoritos`}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
