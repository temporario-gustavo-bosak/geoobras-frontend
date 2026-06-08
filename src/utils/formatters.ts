import type { IecCategory, ObraListItem, StatusObra } from '../types/api'

// ─── IEC Score helpers ─────────────────────────────────────────────────────

/** Retorna a categoria de um IEC score */
export function getIecCategory(score: number | null | undefined): IecCategory {
  if (score === null || score === undefined) return 'sem_dados'
  if (score >= 80) return 'excelente'
  if (score >= 60) return 'moderada'
  if (score >= 40) return 'atencao'
  return 'critica'
}


export function getIecLabel(score: number | null | undefined): string {
  const cat = getIecCategory(score)
  const labels: Record<IecCategory, string> = {
    excelente: 'Excelente',
    moderada: 'Moderada',
    atencao: 'Atenção',
    critica: 'Crítica',
    sem_dados: 'Sem dados',
  }
  return labels[cat]
}


/** Retorna o hex color de um IEC score */
export function getIecColor(score: number | null | undefined): string {
  const cat = getIecCategory(score)
  const colors: Record<IecCategory, string> = {
    excelente: '#22c55e',
    moderada: '#eab308',
    atencao: '#f97316',
    critica: '#ef4444',
    sem_dados: '#9ca3af',
  }
  return colors[cat]
}

// ─── Status helpers ────────────────────────────────────────────────────────

const STATUS_LABELS: Record<StatusObra, string> = {
  planejada: 'Planejada',
  em_execucao: 'Em Execução',
  concluida: 'Concluída',
  paralisada: 'Paralisada',
  cancelada: 'Cancelada',
  inacabada: 'Inacabada',
  desconhecida: 'Desconhecida',
}

export function getStatusLabel(status: StatusObra | null | undefined): string {
  if (!status) return 'Desconhecido'
  return STATUS_LABELS[status] ?? status
}

const STATUS_COLORS: Record<StatusObra, string> = {
  planejada: '#0066A6',
  em_execucao: '#0066A6',
  concluida: '#00984A',
  paralisada: '#ef4444',
  cancelada: '#727D84',
  inacabada: '#f97316',
  desconhecida: '#9ca3af',
}

export function getStatusColor(status: StatusObra | null | undefined): string {
  if (!status) return '#9ca3af'
  return STATUS_COLORS[status] ?? '#9ca3af'
}

// ─── Formatação de números ─────────────────────────────────────────────────────

/** Moeda */
export function formatCurrency(value: number | null | undefined): string {
  if (value === null || value === undefined) return '—'
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value)
}

/** Decimal */
export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined) return '—'
  return `${value.toFixed(1)}%`
}

/** Separador de milhar */
export function formatNumber(value: number | null | undefined): string {
  if (value === null || value === undefined) return '—'
  return new Intl.NumberFormat('pt-BR').format(value)
}

// ─── Formatação de data ───────────────────────────────────────────────────────

/** Formata ISO para DD/MM/YYYY */
export function formatDate(date: string | null | undefined): string {
  if (!date) return '—'
  try {
    const d = new Date(date + 'T00:00:00')
    return d.toLocaleDateString('pt-BR')
  } catch {
    return date
  }
}

// ─── Obra helpers ──────────────────────────────────────────────────────────

export function hasFlags(obra: ObraListItem): boolean {
  return !!(
    obra.flag_possivel_atraso ||
    obra.flag_data_fim_pendente ||
    obra.flag_populacao_suspeita ||
    obra.flag_empregos_suspeitos
  )
}

/** Truncate*/
export function truncate(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text
  return text.slice(0, maxLen) + '…'
}

/** Fonte principal */
export function getFonteLabel(fonte: string | null): string {
  const map: Record<string, string> = {
    obrasgov: 'ObrasGov',
    tce: 'TCE-RJ',
    mista: 'ObrasGov + TCE',
    convenio: 'Convênio',
  }
  return fonte ? (map[fonte] ?? fonte) : '—'
}
