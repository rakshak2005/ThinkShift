import { useState } from "react"
import Navbar from "../components/Navbar"
import { API_BASE_URL } from "../config"
import { Sliders, Activity, Zap, Play, CheckCircle2, HelpCircle } from "lucide-react"

export default function Simulator() {
  const [problem, setProblem] = useState("Urban gridlock and bus transit delays during peak hours")
  const [budgetLevel, setBudgetLevel] = useState(60)
  const [govSupport, setGovSupport] = useState(75)
  const [timelineYears, setTimelineYears] = useState(4)
  const [publicAcceptance, setPublicAcceptance] = useState(65)
  const [loading, setLoading] = useState(false)
  const [simData, setSimData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const runSimulation = async () => {
    if (!problem.trim()) return
    setLoading(true)
    setError(null)

    try {
      const res = await fetch(`${API_BASE_URL}/api/simulate-solution`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problem,
          budgetLevel,
          govSupport,
          timelineYears,
          publicAcceptance
        })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Simulation failed")
      setSimData(data)
    } catch (err: any) {
      setError(err.message || "Failed to run simulation")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sliders className="w-3.5 h-3.5" /> Dynamic Policy & Impact Modeling
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            AI Solution Simulator
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Adjust budget envelopes, political capital, timelines, and public support sliders to simulate intervention payoffs, environmental gains, and systemic bottlenecks.
          </p>
        </div>

        {/* Problem & Sliders Control Center */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-xl mb-10">
          <div className="mb-6">
            <label className="block text-xs font-bold uppercase text-slate-600 mb-2">
              Problem to Model
            </label>
            <input
              type="text"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-xs md:text-sm font-medium outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="e.g. City traffic congestion, plastic waste, hospital wait times..."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Slider 1: Budget */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase text-slate-700">
                <span>Capital Budget Envelope</span>
                <span className="text-purple-600 font-mono text-sm">{budgetLevel}% (${budgetLevel}M Scale)</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={budgetLevel}
                onChange={(e) => setBudgetLevel(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Lean / Pilot ($10M)</span>
                <span>Mega Infrastructure ($100M+)</span>
              </div>
            </div>

            {/* Slider 2: Government Support */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase text-slate-700">
                <span>Government & Regulatory Will</span>
                <span className="text-purple-600 font-mono text-sm">{govSupport}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={govSupport}
                onChange={(e) => setGovSupport(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Bureaucratic Friction (10%)</span>
                <span>Fast-Track Executive Priority (100%)</span>
              </div>
            </div>

            {/* Slider 3: Timeline */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase text-slate-700">
                <span>Implementation Horizon</span>
                <span className="text-purple-600 font-mono text-sm">{timelineYears} Years</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={timelineYears}
                onChange={(e) => setTimelineYears(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Rapid Sprint (1 yr)</span>
                <span>Decadal Infrastructure (10 yrs)</span>
              </div>
            </div>

            {/* Slider 4: Public Acceptance */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase text-slate-700">
                <span>Public Acceptance & Compliance</span>
                <span className="text-purple-600 font-mono text-sm">{publicAcceptance}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={publicAcceptance}
                onChange={(e) => setPublicAcceptance(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>High Resistance / Protests</span>
                <span>Broad Citizen Consensus</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <HelpCircle className="w-4 h-4" />
              <span>Simulations are predictive model estimates based on comparative civic indices.</span>
            </div>

            <button
              onClick={runSimulation}
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:bg-purple-300"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Computing Dynamics...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Run Live Simulation</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-8">
            {error}
          </div>
        )}

        {/* Simulation Output Dashboard */}
        {simData && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Top Scorecard */}
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
                    Simulation Forecast
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">Projected System Performance</h3>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-800">
                  <Activity className="w-4 h-4 text-purple-600" />
                  <span>Model Confidence: {simData.confidence || 78}%</span>
                </div>
              </div>

              <p className="text-xs md:text-sm text-slate-600 mb-8 leading-relaxed">
                {simData.simulationSummary}
              </p>

              {/* Impact Metric Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {simData.impactMetrics?.map((m: any, idx: number) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                    <span className="text-xs font-semibold text-slate-500 block mb-1">{m.label}</span>
                    <span className="text-2xl md:text-3xl font-black text-purple-700 tracking-tight">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottlenecks & Sensitivities */}
              <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
                <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200">
                  <h4 className="text-xs font-bold uppercase text-rose-900 mb-2 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-rose-600" /> Core System Bottlenecks
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {simData.bottlenecks?.map((b: string, i: number) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                  <h4 className="text-xs font-bold uppercase text-emerald-900 mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Maximum Sensitivity Lever
                  </h4>
                  <p className="text-xs text-slate-700">{simData.sensitivities}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
