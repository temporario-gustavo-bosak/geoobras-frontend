/**
 * Header — Fixed top bar with logo, and action buttons
 */

import { Bookmark, Filter, Moon, Sun } from 'lucide-react'
import { useAppStore } from '../../store/appStore'
import logoDark from '../../assets/images/logo-full-darkmode.png'
import logoLight from '../../assets/images/logo-full.png'

export default function Header() {
  const darkMode = useAppStore((s) => s.darkMode)
  const setDarkMode = useAppStore((s) => s.setDarkMode)
  const setFilterPanelOpen = useAppStore((s) => s.setFilterPanelOpen)
  const setFavoritesPanelOpen = useAppStore((s) => s.setFavoritesPanelOpen)
  const favorites = useAppStore((s) => s.favorites)

  return (
    <header className="app-header" role="banner">
      {/* Logo */}
      <div className="header-logo">
        <img
          src={darkMode ? logoDark : logoLight}
          alt="GeoObras — Transparência em Obras Públicas"
          className="header-logo-img"
        />
      </div>

      {/* Action buttons */}
      <nav className="header-actions" aria-label="Ações do cabeçalho">
        {/* Favorites */}
        <button
          className="header-btn"
          onClick={() => setFavoritesPanelOpen(true)}
          aria-label={`Ver favoritos (${favorites.length} salvo${favorites.length !== 1 ? 's' : ''})`}
          title="Ver favoritos"
        >
          <Bookmark size={18} aria-hidden="true" />
          {favorites.length > 0 && (
            <span className="header-badge" aria-hidden="true">
              {favorites.length}
            </span>
          )}
        </button>

        {/* Filter */}
        <button
          className="header-btn"
          onClick={() => setFilterPanelOpen(true)}
          aria-label="Abrir filtros de obras"
          title="Filtrar obras"
        >
          <Filter size={18} aria-hidden="true" />
        </button>

        {/* Dark/light mode */}
        <button
          className="header-btn"
          onClick={() => setDarkMode(!darkMode)}
          aria-label={darkMode ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
          title={darkMode ? 'Modo claro' : 'Modo escuro'}
        >
          {darkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  )
}
