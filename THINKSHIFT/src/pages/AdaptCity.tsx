import { useState } from "react"
import Navbar from "../components/Navbar"
import { API_BASE_URL } from "../config"
import { 
  Building2, 
  MapPin, 
  Wallet, 
  ArrowRight, 
  ShieldAlert, 
  CheckCircle, 
  Sparkles,
  Layers,
  AlertCircle
} from "lucide-react"

export default function AdaptCity() {
  const [problem, setProblem] = useState("Severe traffic congestion and irregular bus connectivity during peak tech corridor hours")
  const [country, setCountry] = useState("India")
  const [state, setState] = useState("Karnataka")
  const [city, setCity] = useState("Bengaluru")
  const [budget, setBudget] = useState("₹15 Crore (Tactical Pilot Phase)")
  const [timeline, setTimeline] = useState("18 Months")
  const [benchmarkCountry, setBenchmarkCountry] = useState("Singapore")
  const [loading, setLoading] = useState(false)
  const [adaptationData, setAdaptationData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const handleAdapt = async () => {
    if (!problem.trim() || !city.trim()) return
    setLoading(true)
    setError(null)
    setAdaptationData(null)

    try {
      const res = await fetch(`${API_BASE_URL}/api/adapt-city`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problem,
          country,
          state,
          city,
          budget,
          timeline,
          benchmarkCountry
        })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Adaptation failed")
      setAdaptationData(data)
    } catch (err: any) {
      setError(err.message || "Failed to generate adaptation plan")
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" /> Localization & Execution Engine
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            "Adapt It To My City"
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Translate global benchmark solutions (Singapore, Japan, Sweden) into realistic, jurisdiction-specific implementation roadmaps tailored to your local budget, timeline, and administrative constraints.
          </p>
        </div>

        {/* Input Form Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-xl mb-12">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600" /> Specify Local Jurisdiction & Constraints
          </h2>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Problem Statement</label>
              <textarea
                rows={2}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3 text-xs outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe local challenge..."
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Benchmark Model</label>
              <select
                value={benchmarkCountry}
                onChange={(e) => setBenchmarkCountry(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="Singapore">Singapore (Technocratic Dynamic Pricing & Mass Rapid Transit)</option>
                <option value="Japan">Japan (Transit-Oriented Development & Operational Kaizen)</option>
                <option value="Germany">Germany (Mittelstand Industrial Quality & Multi-modal Integration)</option>
                <option value="Sweden">Sweden (Vision Zero Safety & Eco-Centric Decarbonization)</option>
                <option value="Switzerland">Switzerland (Taktfahrplan Synchronized Micro-Transit)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Country</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2 text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">State / Province</label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2 text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">City / Region</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2 text-xs font-medium"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">Target Timeline</label>
              <input
                type="text"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2 text-xs font-medium"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-2 text-xs text-slate-600 w-full sm:w-auto">
              <Wallet className="w-4 h-4 text-emerald-600" />
              <span>Budget Envelope:</span>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="rounded-md border border-slate-300 px-2 py-1 text-xs font-bold text-emerald-700"
              />
            </div>

            <button
              onClick={handleAdapt}
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:bg-emerald-300"
            >
              {loading ? "Adapting Mechanisms..." : "Generate Localized Action Plan"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-8 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        {/* Adaptation Results */}
        {adaptationData && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Top Adaptation Matrix */}
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                    Adaptation Blueprint
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">
                    {benchmarkCountry} Model $\longrightarrow$ {city} ({state}, {country})
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Feasibility Score</span>
                    <span className="text-2xl font-black text-emerald-600">
                      {adaptationData.expectedOutcomes?.confidenceScore || 82}%
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200">
                  <h4 className="text-xs font-bold uppercase text-blue-900 mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Original Benchmark Principles
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {adaptationData.originalModel?.coreMechanisms?.map((m: string, i: number) => (
                      <li key={i}>• {m}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
                  <h4 className="text-xs font-bold uppercase text-amber-900 mb-2 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-600" /> Local Constraints Filter
                  </h4>
                  <p className="text-xs text-slate-700 mb-1">
                    <strong>Jurisdictional:</strong> {adaptationData.localConstraints?.jurisdictional}
                  </p>
                  <p className="text-xs text-slate-700">
                    <strong>Social:</strong> {adaptationData.localConstraints?.social}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                  <h4 className="text-xs font-bold uppercase text-emerald-900 mb-2 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Projected Impact
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {adaptationData.expectedOutcomes?.projectedImpact?.map((imp: string, i: number) => (
                      <li key={i}>✓ {imp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Step-by-Step Roadmap */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-4 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-600" /> Phased Implementation Roadmap
                </h4>
                <div className="space-y-4">
                  {adaptationData.adaptedRoadmap?.map((step: any, idx: number) => (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                          {step.phase}
                        </span>
                        <p className="text-xs font-bold text-slate-900">{step.action}</p>
                      </div>
                      <div className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-[11px] font-medium text-slate-600 whitespace-nowrap">
                        🎯 Milestone: <strong className="text-slate-800">{step.milestone}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
