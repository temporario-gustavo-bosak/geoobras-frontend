/**
 * ObraDetailPanel — Expanded view showing full obra info with tabs
 * Tabs: Geral | Financeiro | Contato | Dashboard
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowLeft,
  BarChart2,
  Bookmark,
  BookmarkCheck,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Database,
  DollarSign,
  Home,
  Link,
  MapPin,
  RefreshCw,
  Ruler,
  TrendingDown,
  TrendingUp,
  Users,
  X,
  XCircle
} from 'lucide-react'
import { useAppStore } from '../../store/appStore'
import IecBadge from './IecBadge'
import StatusBadge from './StatusBadge'
import ObraCharts from './ObraCharts'
import InsightBox from './InsightBox'
import {
  formatCurrency,
  formatDate,
  formatNumber,
  formatPercent,
  getFonteLabel
} from '../../utils/formatters'

type Tab = 'geral' | 'financeiro' | 'contato' | 'dashboard'

const TABS: { key: Tab; label: string }[] = [
  { key: 'geral', label: 'Geral' },
  { key: 'financeiro', label: 'Financeiro' },
  { key: 'contato', label: 'Contato' },
  { key: 'dashboard', label: 'Dashboard' }
]

export default function ObraDetailPanel () {
  const [activeTab, setActiveTab] = useState<Tab>('geral')

  const detalhe = useAppStore(s => s.selectedObraDetalhe)
  const detalheLoading = useAppStore(s => s.detalheLoading)
  const detalheError = useAppStore(s => s.detalheError)
  const setPanelMode = useAppStore(s => s.setPanelMode)
  const setSelectedObraId = useAppStore(s => s.setSelectedObraId)
  const addFavorite = useAppStore(s => s.addFavorite)
  const removeFavorite = useAppStore(s => s.removeFavorite)
  const isFavorite = useAppStore(s => s.isFavorite)
  const obras = useAppStore(s => s.obras)
  const selectedId = useAppStore(s => s.selectedObraId)

  const obraList = obras.find(o => o.id === selectedId)
  const favorited = selectedId ? isFavorite(selectedId) : false

  function handleBack () {
    setPanelMode('summary')
  }

  function handleClose () {
    setSelectedObraId(null)
    setPanelMode(null)
  }

  function handleFavorite () {
    if (!obraList) return
    if (favorited) removeFavorite(obraList.id)
    else addFavorite(obraList)
  }

  if (detalheLoading) {
    return (
      <motion.aside
        className='detail-panel'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        aria-label='Carregando detalhes da obra'
        aria-busy='true'
      >
        <div className='detail-skeleton'>
          {[1, 2, 3, 4].map(i => (
            <div
              key={i}
              className='skeleton-line'
              style={{ width: `${80 - i * 10}%` }}
            />
          ))}
        </div>
      </motion.aside>
    )
  }

  if (detalheError || !detalhe) {
    return (
      <motion.aside
        className='detail-panel'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        aria-label='Erro ao carregar obra'
      >
        <button className='detail-back-btn' onClick={handleBack}>
          <ArrowLeft size={14} aria-hidden='true' />
          Voltar
        </button>
        <p className='detail-error'>{detalheError ?? 'Obra não encontrada'}</p>
      </motion.aside>
    )
  }

  return (
    <motion.aside
      className='detail-panel'
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      role='complementary'
      aria-label={`Detalhes da obra: ${detalhe.nome}`}
    >
      {/* Header row */}
      <div className='detail-header'>
        <button
          className='detail-back-btn'
          onClick={handleBack}
          aria-label='Voltar ao resumo'
        >
          <ArrowLeft size={14} aria-hidden='true' />
          Voltar
        </button>
        <div className='detail-header-actions'>
          <button
            className='detail-fav-btn'
            onClick={handleFavorite}
            aria-label={
              favorited ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
            }
          >
            {favorited ? (
              <BookmarkCheck size={18} aria-hidden='true' />
            ) : (
              <Bookmark size={18} aria-hidden='true' />
            )}
          </button>
          <button
            className='detail-close-btn'
            onClick={handleClose}
            aria-label='Fechar detalhes'
          >
            <X size={16} aria-hidden='true' />
          </button>
        </div>
      </div>

      {/* Title + badges */}
      <h2 className='detail-title'>{detalhe.nome}</h2>
      <div className='detail-badges'>
        <IecBadge score={detalhe.iec_score} />
        <StatusBadge status={detalhe.status_obra} />
      </div>

      {/* Tabs */}
      <nav className='detail-tabs' role='tablist' aria-label='Seções da obra'>
        {TABS.map(tab => (
          <button
            key={tab.key}
            role='tab'
            aria-selected={activeTab === tab.key}
            className={`detail-tab ${
              activeTab === tab.key ? 'detail-tab--active' : ''
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Tab content */}
      <div className='detail-content' role='tabpanel'>
        {/* ── GERAL ── */}
        {activeTab === 'geral' && (
          <div className='tab-geral'>
            {/* Address */}
            {detalhe.logradouro && (
              <InfoCard icon={<MapPin size={12} />} label='Endereço'>
                <p>{detalhe.logradouro}</p>
              </InfoCard>
            )}

            {/* Dates row */}
            <div className='info-row'>
              <InfoCard icon={<Calendar size={12} />} label='Início da Obra'>
                <p>{formatDate(detalhe.data_inicio)}</p>
              </InfoCard>
              <InfoCard
                icon={<Calendar size={12} />}
                label='Conclusão Prevista'
              >
                <p>{formatDate(detalhe.data_fim_prevista)}</p>
              </InfoCard>
              <InfoCard icon={<Calendar size={12} />} label='Conclusão Real'>
                <p>{formatDate(detalhe.data_fim_real)}</p>
              </InfoCard>
            </div>

            {/* Metrics row */}
            <div className='info-row'>
              <InfoCard
                icon={<BarChart2 size={12} />}
                label='Índice de Eficiência'
              >
                <p>{detalhe.iec_score?.toFixed(1) ?? '—'}</p>
              </InfoCard>
              <InfoCard
                icon={<AlertTriangle size={12} />}
                label='Risco de Gestão'
              >
                <p>
                  {detalhe.flag_possivel_atraso
                    ? 'Alto'
                    : detalhe.iec_score !== null && detalhe.iec_score < 60
                    ? 'Médio'
                    : 'Normal'}
                </p>
              </InfoCard>
            </div>

            {/* Progress */}
            <InfoCard icon={<RefreshCw size={12} />} label='Progresso'>
              <div className='progress-value-row'>
                <span>{formatPercent(detalhe.percentual_fisico)}</span>
              </div>
              <div
                className='progress-bar'
                role='progressbar'
                aria-valuenow={detalhe.percentual_fisico ?? 0}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className='progress-fill'
                  style={{
                    width: `${Math.min(detalhe.percentual_fisico ?? 0, 100)}%`
                  }}
                />
              </div>
            </InfoCard>

            {/* Territorial extension (mock) */}
            <InfoCard icon={<Ruler size={12} />} label='Extensão Territorial'>
              <p>982 m</p>
            </InfoCard>

            {/* Atraso flag */}
            {detalhe.flag_possivel_atraso && (
              <div className='info-flag info-flag--danger' role='alert'>
                <AlertTriangle size={14} aria-hidden='true' />
                {` `} Possível atraso detectado
                {detalhe.dias_atraso ? ` — ${detalhe.dias_atraso} dias` : ''}
              </div>
            )}

            {/* Fonte */}
            <div className='info-fonte'>
              Fonte: {getFonteLabel(detalhe.fonte_principal)}
            </div>

            {/* AI Insight */}
            <InsightBox obraId={detalhe.id_obra_geoobras} />
          </div>
        )}

        {/* ── FINANCEIRO ── */}
        {activeTab === 'financeiro' && (
          <div className='tab-financeiro'>
            <div className='info-row'>
              <InfoCard
                icon={<DollarSign size={12} />}
                label='Valor Contratado'
              >
                <p className='value-highlight'>
                  {formatCurrency(detalhe.valor_total_contratado)}
                </p>
              </InfoCard>
              <InfoCard icon={<CreditCard size={12} />} label='Valor Pago'>
                <p className='value-highlight'>
                  {formatCurrency(detalhe.valor_pago_acumulado)}
                </p>
              </InfoCard>
            </div>

            <div className='info-row'>
              <InfoCard icon={<TrendingUp size={12} />} label='Exec. Física'>
                <p>{formatPercent(detalhe.percentual_fisico)}</p>
              </InfoCard>
              <InfoCard icon={<TrendingDown size={12} />} label='Desembolso'>
                <p>{formatPercent(detalhe.percentual_desembolso)}</p>
              </InfoCard>
            </div>

            {/* Flags */}
            <div className='flags-section'>
              <FlagItem
                label='Possível Atraso'
                active={!!detalhe.flag_possivel_atraso}
              />
              <FlagItem
                label='Data Fim Pendente'
                active={detalhe.flag_data_fim_pendente}
              />
              <FlagItem
                label='Pop. Suspeita'
                active={detalhe.flag_populacao_suspeita}
              />
              <FlagItem
                label='Empregos Suspeitos'
                active={detalhe.flag_empregos_suspeitos}
              />
            </div>

            {/* Contracts */}
            {detalhe.contratos.length > 0 && (
              <div className='contracts-section'>
                <h3 className='section-subtitle'>Contratos</h3>
                {detalhe.contratos.map(c => (
                  <div key={c.id} className='contract-item'>
                    <span className='contract-number'>{c.numero_contrato}</span>
                    <span className='contract-value'>
                      {formatCurrency(c.valor_global)}
                    </span>
                    <StatusBadge status={c.situacao as any} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── CONTATO ── */}
        {activeTab === 'contato' && (
          <div className='tab-contato'>
            <InfoCard icon={<Building2 size={12} />} label='Município'>
              <p>
                {detalhe.municipio ?? '—'} — {detalhe.uf ?? '—'}
              </p>
            </InfoCard>
            {detalhe.bairro && (
              <InfoCard icon={<Home size={12} />} label='Bairro'>
                <p>{detalhe.bairro}</p>
              </InfoCard>
            )}
            {detalhe.logradouro && (
              <InfoCard icon={<MapPin size={12} />} label='Logradouro'>
                <p>{detalhe.logradouro}</p>
              </InfoCard>
            )}
            {detalhe.populacao_beneficiada && (
              <InfoCard
                icon={<Users size={12} />}
                label='População Beneficiada'
              >
                <p>{formatNumber(detalhe.populacao_beneficiada)} pessoas</p>
              </InfoCard>
            )}
            {detalhe.empregos_gerados && (
              <InfoCard icon={<Briefcase size={12} />} label='Empregos Gerados'>
                <p>{formatNumber(detalhe.empregos_gerados)}</p>
              </InfoCard>
            )}
            {detalhe.id_unico_obrasgov && (
              <InfoCard icon={<Link size={12} />} label='ID ObrasGov'>
                <p className='code-text'>{detalhe.id_unico_obrasgov}</p>
              </InfoCard>
            )}
            {detalhe.fonte_principal && (
              <InfoCard icon={<Database size={12} />} label='Fonte dos Dados'>
                <p>{getFonteLabel(detalhe.fonte_principal)}</p>
              </InfoCard>
            )}
            {detalhe.atualizado_em && (
              <InfoCard icon={<Clock size={12} />} label='Última Atualização'>
                <p>{formatDate(detalhe.atualizado_em.split('T')[0])}</p>
              </InfoCard>
            )}
          </div>
        )}

        {/* ── DASHBOARD ── */}
        {activeTab === 'dashboard' && <ObraCharts obra={detalhe} />}
      </div>
    </motion.aside>
  )
}

// ─── Helper sub-components ─────────────────────────────────────────────────

function InfoCard ({
  icon,
  label,
  children
}: {
  icon: React.JSX.Element
  label: string
  children: React.ReactNode
}) {
  return (
    <div className='info-card'>
      <dt className='info-card-label'>
        <span aria-hidden='true'>{icon}</span>
        {label}
      </dt>
      <dd className='info-card-value'>{children}</dd>
    </div>
  )
}

function FlagItem ({ label, active }: { label: string; active: boolean }) {
  return (
    <div
      className={`flag-item ${active ? 'flag-item--active' : 'flag-item--ok'}`}
    >
      <span aria-hidden='true'>
        {active ? (
          <XCircle size={14} className='text-red-500' aria-hidden='true' />
        ) : (
          <CheckCircle2
            size={14}
            className='text-green-500'
            aria-hidden='true'
          />
        )}
      </span>
      {label}
      <span className='flag-status'>{active ? 'Sim' : 'Não'}</span>
    </div>
  )
}
