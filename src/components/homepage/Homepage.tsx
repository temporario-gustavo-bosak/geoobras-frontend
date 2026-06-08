/**
 * Homepage — Main view of the GeoObras SPA
 * Orchestrates map, panels, overlays, and data fetching
 */

import { useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useAppStore } from '../../store/appStore'
import { fetchObras, fetchObraDetalhe, fetchEstatisticas } from '../../utils/api'
import Header from './Header'
import SidePanel from './SidePanel'
import ObraSummaryCard from './ObraSummaryCard'
import ObraDetailPanel from './ObraDetailPanel'
import FilterPanel from './FilterPanel'
import FavoritesPanel from './FavoritesPanel'
import MapView from './MapView'

export default function Homepage() {
  const setObras = useAppStore((s) => s.setObras)
  const setObrasLoading = useAppStore((s) => s.setObrasLoading)
  const setObrasError = useAppStore((s) => s.setObrasError)
  const setSelectedObraDetalhe = useAppStore((s) => s.setSelectedObraDetalhe)
  const setDetalheLoading = useAppStore((s) => s.setDetalheLoading)
  const setDetalheError = useAppStore((s) => s.setDetalheError)
  const setEstatisticas = useAppStore((s) => s.setEstatisticas)
  const getApiFilters = useAppStore((s) => s.getApiFilters)
  const filters = useAppStore((s) => s.filters)

  const selectedObraId = useAppStore((s) => s.selectedObraId)
  const panelMode = useAppStore((s) => s.panelMode)

  // ── Load obras list when filters change ───────────────────────────────────
  const loadObras = useCallback(async () => {
    setObrasLoading(true)
    setObrasError(null)
    try {
      const apiFilters = getApiFilters()
      const data = await fetchObras(apiFilters)
      setObras(data.items, data.total)
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erro ao carregar obras'
      setObrasError(message)
    } finally {
      setObrasLoading(false)
    }
  }, [filters]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadObras()
  }, [loadObras])

  // ── Load statistics once ──────────────────────────────────────────────────
  useEffect(() => {
    fetchEstatisticas()
      .then(setEstatisticas)
      .catch(() => {
        // Non-critical, silently fail
      })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ── Load obra detalhe when selected ID changes ────────────────────────────
  useEffect(() => {
    if (!selectedObraId) {
      setSelectedObraDetalhe(null)
      return
    }

    setDetalheLoading(true)
    setDetalheError(null)

    fetchObraDetalhe(selectedObraId)
      .then((detalhe) => setSelectedObraDetalhe(detalhe))
      .catch((err: unknown) => {
        const msg = err instanceof Error ? err.message : 'Erro ao carregar detalhes'
        setDetalheError(msg)
      })
      .finally(() => setDetalheLoading(false))
  }, [selectedObraId]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="homepage">
      {/* Fixed header */}
      <Header />

      {/* Map fills the entire background */}
      <MapView />

      {/* Side panel (list view or summary card overlays map on left) */}
      <div className="panel-container" aria-live="polite">
        <AnimatePresence mode="wait">
          {panelMode === null && <SidePanel key="list" />}
          {panelMode === 'summary' && <ObraSummaryCard key="summary" />}
          {panelMode === 'detail' && <ObraDetailPanel key="detail" />}
        </AnimatePresence>
      </div>

      {/* Overlay panels */}
      <FilterPanel />
      <FavoritesPanel />
    </div>
  )
}
