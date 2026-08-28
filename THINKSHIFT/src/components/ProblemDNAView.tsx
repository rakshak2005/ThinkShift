import React from "react"
import { AlertCircle, Target, Users, GitFork, Gauge, TrendingUp, CheckCircle } from "lucide-react"

export interface ProblemDNA {
  title: string
  category: string
  geography: string
  metrics: {
    severity: number
    complexity: number
    urgency: number
    economicImpactScore: number
  }
  stakeholders: string[]
  rootCauses: string[]
  symptoms: string[]
  constraints: string[]
  economicImpact: string
  timeHorizon: string
  measurableKPIs: string[]
}

interface Props {
  dna: ProblemDNA
}

function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-600">
        <span>{label}</span>
        <span className="font-mono text-slate-800">{value}%</span>
      </div>
      <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200">
        <div
          className={`h-full rounded-full ${color} transition-all duration-700 ease-out`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

export const ProblemDNAView: React.FC<Props> = ({ dna }) => {
  return (
    <div className="w-full rounded-3xl border border-blue-200/80 bg-gradient-to-b from-blue-50/50 via-white to-slate-50 p-6 md:p-8 shadow-xl shadow-blue-500/5 mb-12">
      {/* Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-[11px] font-bold text-white uppercase tracking-widest">
              Problem DNA Extracted
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-[11px] font-semibold text-slate-700">
              {dna.category || "General"}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-[11px] font-medium text-amber-800">
              📍 {dna.geography || "Cross-Regional"}
            </span>
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">{dna.title}</h2>
        </div>

        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm text-xs font-semibold text-slate-600">
          <Gauge className="w-4 h-4 text-blue-600" />
          <span>Horizon: </span>
          <span className="text-blue-700 font-bold">{dna.timeHorizon || "Medium-term"}</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm mb-6">
        <MetricBar label="Severity" value={dna.metrics?.severity || 75} color="bg-gradient-to-r from-red-500 to-rose-600" />
        <MetricBar label="Complexity" value={dna.metrics?.complexity || 85} color="bg-gradient-to-r from-purple-500 to-indigo-600" />
        <MetricBar label="Urgency" value={dna.metrics?.urgency || 80} color="bg-gradient-to-r from-amber-500 to-orange-600" />
        <MetricBar label="Economic Drag" value={dna.metrics?.economicImpactScore || 70} color="bg-gradient-to-r from-blue-500 to-cyan-600" />
      </div>

      {/* Breakdown Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Stakeholders & Causes */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h4 className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              <Users className="w-4 h-4 text-blue-600" /> Primary Stakeholders
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {dna.stakeholders?.map((s, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-medium text-slate-700 border border-slate-200">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h4 className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              <GitFork className="w-4 h-4 text-purple-600" /> Root Causes
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {dna.rootCauses?.map((cause, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">•</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Symptoms & Constraints */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h4 className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              <AlertCircle className="w-4 h-4 text-amber-600" /> Surface Symptoms
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {dna.symptoms?.map((symptom, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h4 className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              <Target className="w-4 h-4 text-rose-600" /> Operational Constraints
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {dna.constraints?.map((constraint, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>{constraint}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Economic Burden & KPIs */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h4 className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" /> Economic Burden
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">{dna.economicImpact}</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
            <h4 className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              <CheckCircle className="w-4 h-4 text-blue-600" /> Measurable Success KPIs
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {dna.measurableKPIs?.map((kpi, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-600 font-semibold">✓</span>
                  <span>{kpi}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
