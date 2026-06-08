/**
 * InsightBox — Fetches and displays AI/analytical insight for an obra
 * Supports auditor / cidadao persona toggle
 */

import { useState, useEffect } from 'react'
import { fetchInsight } from '../../utils/api'
import type { InsightResponse } from '../../types/api'
import { Sparkles } from 'lucide-react'

interface InsightBoxProps {
  obraId: string
}

export default function InsightBox({ obraId }: InsightBoxProps) {
  const [persona, setPersona] = useState<'auditor' | 'cidadao'>('auditor')
  const [insight, setInsight] = useState<InsightResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    fetchInsight(obraId, persona)
      .then((data) => {
        if (!cancelled) setInsight(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [obraId, persona])

  return (
    <div className="insight-box" aria-label="Análise inteligente da obra">
      {/* Header */}
      <div className="insight-header">
        <span className="insight-icon" aria-hidden="true">
          <Sparkles size={14} className="insight-icon" aria-hidden="true" />
        </span>
        <span className="insight-title">Análise</span>
        {insight?.fonte === 'fallback' && (
          <span className="insight-source">determinística</span>
        )}
        {insight?.fonte === 'llm' && (
          <span className="insight-source insight-source--llm">IA</span>
        )}

        {/* Persona toggle */}
        <div className="insight-persona" role="group" aria-label="Perfil de análise">
          <button
            className={`persona-btn ${persona === 'auditor' ? 'persona-btn--active' : ''}`}
            onClick={() => setPersona('auditor')}
            aria-pressed={persona === 'auditor'}
          >
            Auditor
          </button>
          <button
            className={`persona-btn ${persona === 'cidadao' ? 'persona-btn--active' : ''}`}
            onClick={() => setPersona('cidadao')}
            aria-pressed={persona === 'cidadao'}
          >
            Cidadão
          </button>
        </div>
      </div>

      {/* Content */}
      {loading && (
        <div className="insight-loading" aria-live="polite" aria-busy="true">
          <div className="skeleton-line" style={{ width: '100%' }} />
          <div className="skeleton-line" style={{ width: '80%' }} />
          <div className="skeleton-line" style={{ width: '60%' }} />
        </div>
      )}

      {error && !loading && (
        <p className="insight-error" role="alert">
          Não foi possível carregar a análise.
        </p>
      )}

      {insight && !loading && (
        <p className="insight-text" aria-live="polite">
          {insight.resumo}
        </p>
      )}
    </div>
  )
}
