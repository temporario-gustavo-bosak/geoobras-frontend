import type {
  ApiFilters,
  EstatisticasResponse,
  InsightResponse,
  ObraDetalhe,
  ObrasListResponse,
} from '../types/api'

// ─── Base URL ──────────────────────────────────────────────────────────────
const BASE_URL = import.meta.env.VITE_API_BASE

// ─── API functions ─────────────────────────────────────────────────────────

/**
 * Busca lista paginada de obras com filtros opcionais.
 */
export async function fetchObras(filters: ApiFilters = {}): Promise<ObrasListResponse> {
  const params = new URLSearchParams()
  if (filters.situacao) params.set('situacao', filters.situacao)
  if (filters.apenas_com_coordenadas) params.set('apenas_com_coordenadas', 'true')
  if (filters.apenas_inconsistencias) params.set('apenas_inconsistencias', 'true')
  if (filters.valor_minimo) params.set('valor_minimo', String(filters.valor_minimo))
  if (filters.page) params.set('page', String(filters.page))
  if (filters.page_size) params.set('page_size', String(filters.page_size))

  const res = await fetch(`${BASE_URL}/api/v1/obras?${params}`)
  if (!res.ok) throw new Error(`Erro ao buscar obras: ${res.status}`)
  return res.json()
}

/**
 * Busca informação detalhada de obra por UUID.
 */
export async function fetchObraDetalhe(id: string): Promise<ObraDetalhe> {
  const res = await fetch(`${BASE_URL}/api/v1/obras/${id}`)
  if (!res.ok) throw new Error(`Erro ao buscar obra: ${res.status}`)
  return res.json()
}

/**
 * Busca AI/analytical insights de uma obra.
 */
export async function fetchInsight(
  id: string,
  persona: 'auditor' | 'cidadao' = 'auditor',
): Promise<InsightResponse> {
  const res = await fetch(`${BASE_URL}/api/v1/obras/${id}/insights?persona=${persona}`)
  if (!res.ok) throw new Error(`Erro ao buscar insight: ${res.status}`)
  return res.json()
}

/**
 * Busca estatísticas agregadas para dashboard.
 */
export async function fetchEstatisticas(): Promise<EstatisticasResponse> {
  const res = await fetch(`${BASE_URL}/api/v1/estatisticas`)
  if (!res.ok) throw new Error(`Erro ao buscar estatísticas: ${res.status}`)
  return res.json()
}

/** Health check */
export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${BASE_URL}/health`)
    console.log(res.ok)
    return res.ok
  } catch {
    console.log('false')
    return false
  }
}
