/**
 * ObraCharts — Dashboard tab with analytics charts using recharts
 */

import {
  AreaChart, Area, PieChart, Pie, Cell,
  ResponsiveContainer, Tooltip, XAxis, YAxis, BarChart, Bar,
} from 'recharts'
import type { ObraDetalhe } from '../../types/api'
import { useAppStore } from '../../store/appStore'
import { formatCurrency, getIecColor, getStatusColor } from '../../utils/formatters'

interface ObraChartsProps {
  obra: ObraDetalhe
}

// Safe tooltip formatter — recharts passes value as unknown
const pctFmt = (val: unknown) => [`${Number(val).toFixed(1)}%`, '']
const numFmt = (val: unknown) => [Number(val).toLocaleString('pt-BR'), '']

export default function ObraCharts({ obra }: ObraChartsProps) {
  const estatisticas = useAppStore((s) => s.estatisticas)

  const progressData = [
    { name: 'Exec. Física', value: obra.percentual_fisico ?? 0, fill: '#0066A6' },
    { name: 'Desembolso', value: obra.percentual_desembolso ?? 0, fill: '#00984A' },
  ]

  const statusData = (estatisticas?.obras_por_status ?? []).map((s) => ({
    name: s.status_obra,
    value: s.qtd,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fill: getStatusColor(s.status_obra as any),
  }))

  const timelineData = Array.from({ length: 6 }, (_, i) => {
    const month = i + 1
    return {
      mes: `M${month}`,
      previsto: Math.round(Math.min(100, (month / 6) * 100)),
      realizado: Math.round(Math.min(100, (month / 6) * (obra.percentual_desembolso ?? 0))),
    }
  })

  const atrasoData = [
    {
      name: 'Em atraso',
      value: estatisticas?.distribuicao_atraso.find((d) => d.flag_possivel_atraso)?.qtd ?? 0,
      fill: '#ef4444',
    },
    {
      name: 'No prazo',
      value: estatisticas?.distribuicao_atraso.find((d) => !d.flag_possivel_atraso)?.qtd ?? 0,
      fill: '#22c55e',
    },
  ]

  return (
    <div className="obra-charts">
      {/* IEC meter */}
      <div className="chart-card">
        <h3 className="chart-title">Índice de Eficiência (IEC)</h3>
        <p className="chart-subtitle">Eficiência composta 0–100</p>
        <div className="iec-meter">
          <div
            className="iec-meter-fill"
            style={{ width: `${obra.iec_score ?? 0}%`, backgroundColor: getIecColor(obra.iec_score) }}
            role="meter"
            aria-valuenow={obra.iec_score ?? 0}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
        <div className="iec-meter-labels">
          <span style={{ color: '#ef4444' }}>0 — Crítico</span>
          <span className="iec-meter-value" style={{ color: getIecColor(obra.iec_score) }}>
            {obra.iec_score !== null ? obra.iec_score.toFixed(1) : '—'}
          </span>
          <span style={{ color: '#22c55e' }}>100 — Excelente</span>
        </div>
      </div>

      {/* Physical vs Financial */}
      <div className="chart-card">
        <h3 className="chart-title">Execução Físico-Financeira</h3>
        <p className="chart-subtitle">Comparativo percentual</p>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={progressData} margin={{ top: 4, right: 8, left: -20, bottom: 4 }}>
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} unit="%" />
            <Tooltip formatter={pctFmt} contentStyle={{ fontSize: 11 }} />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {progressData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Desembolso timeline */}
      <div className="chart-card">
        <h3 className="chart-title">Evolução do Desembolso</h3>
        <p className="chart-subtitle">Previsto vs. realizado (%)</p>
        <ResponsiveContainer width="100%" height={140}>
          <AreaChart data={timelineData} margin={{ top: 4, right: 8, left: -20, bottom: 4 }}>
            <XAxis dataKey="mes" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} unit="%" />
            <Tooltip formatter={pctFmt} contentStyle={{ fontSize: 11 }} />
            <Area type="monotone" dataKey="previsto" stroke="#727D84" fill="#727D84" fillOpacity={0.2} strokeDasharray="4 2" />
            <Area type="monotone" dataKey="realizado" stroke="#0066A6" fill="#0066A6" fillOpacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Status pie */}
      {statusData.length > 0 && (
        <div className="chart-card">
          <h3 className="chart-title">Portfólio Macaé</h3>
          <p className="chart-subtitle">Distribuição por status</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={2} dataKey="value">
                {statusData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip formatter={numFmt} contentStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="chart-legend">
            {statusData.map((s) => (
              <span key={s.name} className="legend-item">
                <span className="legend-dot" style={{ backgroundColor: s.fill }} aria-hidden="true" />
                {s.name}: {s.value.toLocaleString('pt-BR')}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Financial tiles */}
      <div className="chart-tiles">
        <div className="chart-tile">
          <span className="tile-label">Contratado</span>
          <span className="tile-value">{formatCurrency(obra.valor_total_contratado)}</span>
        </div>
        <div className="chart-tile">
          <span className="tile-label">Pago</span>
          <span className="tile-value tile-value--secondary">{formatCurrency(obra.valor_pago_acumulado)}</span>
        </div>
        {obra.populacao_beneficiada && (
          <div className="chart-tile">
            <span className="tile-label">Pop. Beneficiada</span>
            <span className="tile-value">{obra.populacao_beneficiada.toLocaleString('pt-BR')}</span>
          </div>
        )}
        {obra.empregos_gerados && (
          <div className="chart-tile">
            <span className="tile-label">Empregos</span>
            <span className="tile-value">{obra.empregos_gerados}</span>
          </div>
        )}
      </div>

      {/* Delay distribution pie */}
      <div className="chart-card">
        <h3 className="chart-title">Distribuição de Atraso</h3>
        <p className="chart-subtitle">Portfólio completo</p>
        <ResponsiveContainer width="100%" height={140}>
          <PieChart>
            <Pie data={atrasoData} cx="50%" cy="50%" outerRadius={55} dataKey="value">
              {atrasoData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
            </Pie>
            <Tooltip formatter={numFmt} contentStyle={{ fontSize: 11 }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="chart-legend">
          {atrasoData.map((d) => (
            <span key={d.name} className="legend-item">
              <span className="legend-dot" style={{ backgroundColor: d.fill }} aria-hidden="true" />
              {d.name}: {d.value.toLocaleString('pt-BR')}
            </span>
          ))}
        </div>
      </div>

      {/* Last measurement */}
      {obra.metricas_calculado_em && (
        <div className="chart-last-update">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" />
            <path d="M7 4v3l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Última medição em {new Date(obra.metricas_calculado_em).toLocaleDateString('pt-BR')}
        </div>
      )}
    </div>
  )
}
