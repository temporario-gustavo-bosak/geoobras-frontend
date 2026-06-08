export type StatusObra =
  | 'planejada'
  | 'em_execucao'
  | 'concluida'
  | 'paralisada'
  | 'cancelada'
  | 'inacabada'
  | 'desconhecida'

export type FontePrincipal = 'obrasgov' | 'tce' | 'mista' | 'convenio'

export interface ObraListItem {
  id: string
  nome: string
  status: StatusObra | null
  data_inicio: string | null
  data_fim_prevista: string | null
  data_fim_real: string | null
  valor_total_contratado: number | null
  valor_pago_acumulado: number | null
  percentual_fisico: number | null
  percentual_desembolso: number | null
  latitude: number | null
  longitude: number | null
  flag_data_fim_pendente: boolean
  flag_populacao_suspeita: boolean
  flag_empregos_suspeitos: boolean
  flag_possivel_atraso: boolean | null
  fonte_principal: FontePrincipal | null
  iec_score?: number | null
}

export interface ObrasListResponse {
  total: number
  page: number
  page_size: number
  items: ObraListItem[]
}

export interface ContratoItem {
  id: string
  numero_contrato: string
  valor_global: number | null
  valor_acumulado: number | null
  vigencia_fim: string | null
  situacao: string | null
}

export interface ObraDetalhe {
  id_obra_geoobras: string
  id_unico_obrasgov: string | null
  id_obras_tce: string | null
  nome: string
  descricao: string | null
  municipio: string | null
  uf: string | null
  bairro: string | null
  logradouro: string | null
  status_obra: StatusObra | null
  data_inicio: string | null
  data_fim_prevista: string | null
  data_fim_real: string | null
  flag_data_fim_pendente: boolean
  percentual_fisico: number | null
  percentual_desembolso: number | null
  populacao_beneficiada: number | null
  flag_populacao_suspeita: boolean
  empregos_gerados: number | null
  flag_empregos_suspeitos: boolean
  valor_total_contratado: number | null
  valor_pago_acumulado: number | null
  latitude: number | null
  longitude: number | null
  geom: string | null
  dias_atraso: number | null
  flag_possivel_atraso: boolean | null
  iec_score: number | null
  metricas_calculado_em: string | null
  fonte_principal: FontePrincipal | null
  atualizado_em: string | null
  contratos: ContratoItem[]
  convenios: ContratoItem[]
}

export interface InsightFlags {
  possivel_atraso: boolean
  data_fim_pendente: boolean
  populacao_suspeita: boolean
  empregos_suspeitos: boolean
  dias_atraso: number | null
}

export interface InsightResponse {
  resumo: string
  flags: InsightFlags
  iec_score: number | null
  fonte: 'llm' | 'fallback'
  gerado_em: string
}

export interface StatusCount {
  status_obra: StatusObra
  qtd: number
}

export interface AtrasoCount {
  flag_possivel_atraso: boolean
  qtd: number
}

export interface EstatisticasResponse {
  obras_por_status: StatusCount[]
  media_percentual_fisico: number | null
  distribuicao_atraso: AtrasoCount[]
}

// ─── UI Types ─────────────────────────────────────────────────────────────
export type IecCategory = 'excelente' | 'moderada' | 'atencao' | 'critica' | 'sem_dados'

export interface ApiFilters {
  situacao?: StatusObra
  municipio?: string
  apenas_com_coordenadas?: boolean
  apenas_inconsistencias?: boolean
  valor_minimo?: number
  page?: number
  page_size?: number
}
