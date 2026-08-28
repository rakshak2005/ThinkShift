import { useState } from "react"
import Navbar from "../components/Navbar"
import { API_BASE_URL } from "../config"
import { BrainCircuit, Sparkles, ArrowRight, CheckCircle2, TrendingUp } from "lucide-react"

const personas = [
  { id: "Founder", name: "Venture Founder", icon: "🚀", desc: "Speed, product-market fit, zero-to-one leverage" },
  { id: "Investor", name: "Macro Investor", icon: "💎", desc: "Asymmetric upside, risk allocation, compounding capital" },
  { id: "Systems Architect", name: "Systems Architect", icon: "⚙️", desc: "Feedback loops, bottlenecks, scalability" },
  { id: "Policy Maker", name: "Policy Strategist", icon: "🏛️", desc: "Incentive design, regulatory frameworks, public consensus" },
  { id: "Scientist", name: "Empirical Scientist", icon: "🔬", desc: "First principles, falsification, hypothesis testing" }
]

export default function MentalModels() {
  const [problem, setProblem] = useState("How to rapidly scale adoption of a civic technology initiative without massive capital")
  const [selectedPersona, setSelectedPersona] = useState("Founder")
  const [loading, setLoading] = useState(false)
  const [modelData, setModelData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const runModelAnalysis = async () => {
    if (!problem.trim()) return
    setLoading(true)
    setError(null)
    setModelData(null)

    try {
      const res = await fetch(`${API_BASE_URL}/api/mental-models`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem, persona: selectedPersona })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Mental models analysis failed")
      setModelData(data)
    } catch (err: any) {
      setError(err.message || "Failed to analyze mental models")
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <BrainCircuit className="w-3.5 h-3.5" /> High-Leverage Cognitive Lenses
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            High-Leverage Mental Models
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Think like world-class founders, investors, and systems architects. Apply asymmetric upside, 80/20 leverage, and game-theoretic incentive structures.
          </p>
        </div>

        {/* Persona Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 max-w-4xl mx-auto mb-8">
          {personas.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPersona(p.id)}
              className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                selectedPersona === p.id
                  ? "bg-amber-500 text-white border-amber-600 shadow-md scale-102 font-bold"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              <span className="text-2xl block mb-1">{p.icon}</span>
              <span className="text-xs font-bold block">{p.name}</span>
            </button>
          ))}
        </div>

        {/* Problem Input */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="p-2 rounded-2xl bg-white border border-slate-300 shadow-lg flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              className="w-full rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 outline-none text-xs md:text-sm font-medium"
              placeholder="e.g. How to unlock exponential distribution for our local community platform..."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
            />
            <button
              onClick={runModelAnalysis}
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md transition disabled:bg-amber-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              {loading ? "Synthesizing..." : "Apply Mental Models"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-8">
            {error}
          </div>
        )}

        {modelData && (
          <div className="space-y-10 animate-in fade-in duration-500">
            {/* Mindset Core */}
            <div className="p-6 md:p-8 rounded-3xl bg-slate-900 text-white shadow-xl">
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
                <Sparkles className="w-4 h-4" /> {modelData.persona} Lens Operating Doctrine
              </span>
              <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                {modelData.mindsetCore}
              </p>
            </div>

            {/* Applied Mental Models Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {modelData.appliedModels?.map((m: any, idx: number) => (
                <div key={idx} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-lg bg-amber-100 text-amber-800 text-xs font-black flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900">{m.modelName}</h3>
                  </div>
                  <p className="text-xs text-slate-500 italic mb-3">{m.description}</p>
                  <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-slate-800 leading-relaxed">
                    <strong>Tactical Application:</strong> {m.application}
                  </div>
                </div>
              ))}
            </div>

            {/* Unfair Advantage Playbook */}
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-lg">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-600" /> Unconventional High-Leverage Playbook
              </h3>
              <div className="space-y-2.5">
                {modelData.unfairAdvantagePlaybook?.map((step: string, idx: number) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
