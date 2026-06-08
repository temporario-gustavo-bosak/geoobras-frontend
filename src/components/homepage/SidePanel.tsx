/**
 * SidePanel — Left side panel with welcome message, search and obras list
 */

import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../../store/appStore'
import ObraListItemComp from './ObraListItem'

export default function SidePanel() {
  const obras = useAppStore((s) => s.obras)
  const totalObras = useAppStore((s) => s.totalObras)
  const selectedObraId = useAppStore((s) => s.selectedObraId)
  const setSelectedObraId = useAppStore((s) => s.setSelectedObraId)
  const setPanelMode = useAppStore((s) => s.setPanelMode)
  const searchQuery = useAppStore((s) => s.searchQuery)
  const setSearchQuery = useAppStore((s) => s.setSearchQuery)
  const panelMode = useAppStore((s) => s.panelMode)

  // Filter obras by search query client-side
  const filteredObras = useMemo(() => {
    if (!searchQuery.trim()) return obras
    const q = searchQuery.toLowerCase()
    return obras.filter((o) => o.nome.toLowerCase().includes(q))
  }, [obras, searchQuery])

  function handleSelectObra(id: string) {
    setSelectedObraId(id)
    setPanelMode('summary')
  }

  // Hide list panel when showing detail or summary card
  if (panelMode === 'detail') return null

  return (
    <AnimatePresence>
      <motion.aside
        key="sidepanel"
        className="side-panel"
        initial={{ opacity: 0, x: -32 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -32 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        role="complementary"
        aria-label="Lista de obras"
      >
        {/* Welcome header — only shown in default list mode */}
        {panelMode === null && (
          <div className="side-panel-welcome">
            <h1 className="side-panel-title">
              Boas vindas ao<br />
              <span className="side-panel-title-brand">Geo Obras</span>
            </h1>
            <p className="side-panel-subtitle">
              Selecione uma obra, pesquise por nome ou acesse um marcador no mapa para visualizar as
              informações
            </p>
          </div>
        )}

        {/* Search */}
        <div className="side-panel-search">
          <input
            type="search"
            className="search-input"
            placeholder="Fiscalização de obra de...."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Pesquisar obras por nome"
          />
        </div>

        {/* Total count */}
        {totalObras > 0 && (
          <p className="side-panel-count" aria-live="polite">
            {filteredObras.length} de {totalObras} obras
          </p>
        )}

        {/* List */}
        <ul
          className="obra-list"
          role="listbox"
          aria-label="Lista de obras públicas"
          aria-multiselectable="false"
        >
          {filteredObras.map((obra) => (
            <ObraListItemComp
              key={obra.id}
              obra={obra}
              isSelected={obra.id === selectedObraId}
              onClick={handleSelectObra}
            />
          ))}

          {filteredObras.length === 0 && (
            <li className="obra-list-empty" role="option" aria-selected="false">
              Nenhuma obra encontrada
            </li>
          )}
        </ul>
      </motion.aside>
    </AnimatePresence>
  )
}
