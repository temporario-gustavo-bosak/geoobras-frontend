import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ApiFilters, ObraDetalhe, ObraListItem, StatusObra } from '../types/api'

interface FilterState {
  situacao?: StatusObra
  apenas_com_coordenadas: boolean
  apenas_inconsistencias: boolean
  valor_minimo?: number
}

interface AppState {
  // Tema
  darkMode: boolean
  setDarkMode: (val: boolean) => void

  // Lista de obras
  obras: ObraListItem[]
  totalObras: number
  obrasLoading: boolean
  obrasError: string | null
  setObras: (obras: ObraListItem[], total: number) => void
  setObrasLoading: (val: boolean) => void
  setObrasError: (err: string | null) => void

  // Obra selecionada
  selectedObraId: string | null
  selectedObraDetalhe: ObraDetalhe | null
  detalheLoading: boolean
  detalheError: string | null
  setSelectedObraId: (id: string | null) => void
  setSelectedObraDetalhe: (obra: ObraDetalhe | null) => void
  setDetalheLoading: (val: boolean) => void
  setDetalheError: (err: string | null) => void

  // Panel state
  panelMode: null | 'summary' | 'detail'
  setPanelMode: (mode: null | 'summary' | 'detail') => void

  // Filtro
  filterPanelOpen: boolean
  setFilterPanelOpen: (val: boolean) => void
  filters: FilterState
  setFilters: (filters: Partial<FilterState>) => void
  resetFilters: () => void
  getApiFilters: () => ApiFilters

  // Favoritos
  favoritesPanelOpen: boolean
  setFavoritesPanelOpen: (val: boolean) => void

  // Favorites (persistido)
  favorites: ObraListItem[]
  addFavorite: (obra: ObraListItem) => void
  removeFavorite: (id: string) => void
  isFavorite: (id: string) => boolean

  // Pesquisa
  searchQuery: string
  setSearchQuery: (q: string) => void

  // Statistics
  estatisticas: {
    obras_por_status: { status_obra: string; qtd: number }[]
    media_percentual_fisico: number | null
    distribuicao_atraso: { flag_possivel_atraso: boolean; qtd: number }[]
  } | null
  setEstatisticas: (e: AppState['estatisticas']) => void
}

const DEFAULT_FILTERS: FilterState = {
  situacao: undefined,
  apenas_com_coordenadas: false,
  apenas_inconsistencias: false,
  valor_minimo: undefined,
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      
      darkMode: window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
      setDarkMode: (val) => set({ darkMode: val }),

      obras: [],
      totalObras: 0,
      obrasLoading: false,
      obrasError: null,
      setObras: (obras, total) => set({ obras, totalObras: total }),
      setObrasLoading: (val) => set({ obrasLoading: val }),
      setObrasError: (err) => set({ obrasError: err }),

      selectedObraId: null,
      selectedObraDetalhe: null,
      detalheLoading: false,
      detalheError: null,
      setSelectedObraId: (id) => set({ selectedObraId: id }),
      setSelectedObraDetalhe: (obra) => set({ selectedObraDetalhe: obra }),
      setDetalheLoading: (val) => set({ detalheLoading: val }),
      setDetalheError: (err) => set({ detalheError: err }),

      panelMode: null,
      setPanelMode: (mode) => set({ panelMode: mode }),

      filterPanelOpen: false,
      setFilterPanelOpen: (val) => set({ filterPanelOpen: val }),
      filters: { ...DEFAULT_FILTERS },
      setFilters: (newFilters) => set((s) => ({ filters: { ...s.filters, ...newFilters } })),
      resetFilters: () => set({ filters: { ...DEFAULT_FILTERS } }),
      getApiFilters: () => {
        const { filters } = get()
        const result: ApiFilters = { page_size: 200 }
        if (filters.situacao) result.situacao = filters.situacao
        if (filters.apenas_com_coordenadas) result.apenas_com_coordenadas = true
        if (filters.apenas_inconsistencias) result.apenas_inconsistencias = true
        if (filters.valor_minimo) result.valor_minimo = filters.valor_minimo
        return result
      },

      favoritesPanelOpen: false,
      setFavoritesPanelOpen: (val) => set({ favoritesPanelOpen: val }),

      favorites: [],
      addFavorite: (obra) =>
        set((s) => ({
          favorites: s.favorites.some((f) => f.id === obra.id)
            ? s.favorites
            : [...s.favorites, obra],
        })),
      removeFavorite: (id) => set((s) => ({ favorites: s.favorites.filter((f) => f.id !== id) })),
      isFavorite: (id) => get().favorites.some((f) => f.id === id),

      searchQuery: '',
      setSearchQuery: (q) => set({ searchQuery: q }),

      estatisticas: null,
      setEstatisticas: (e) => set({ estatisticas: e }),
    }),
    {
      name: 'geoobras-storage',
      partialize: (state) => ({
        darkMode: state.darkMode,
        favorites: state.favorites,
      }),
    },
  ),
)
