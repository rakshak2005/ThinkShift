import { useState } from "react"
import Navbar from "../components/Navbar"
import { API_BASE_URL } from "../config"
import { Cpu, GitMerge, RotateCcw, Sparkles, ArrowRight, Zap } from "lucide-react"

export default function FirstPrinciples() {
  const [problem, setProblem] = useState("Why do urban transport projects run over budget and still fail to ease congestion?")
  const [loading, setLoading] = useState(false)
  const [fpData, setFpData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const runAnalysis = async () => {
    if (!problem.trim()) return
    setLoading(true)
    setError(null)
    setFpData(null)

    try {
      const res = await fetch(`${API_BASE_URL}/api/first-principles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "First principles deconstruction failed")
      setFpData(data)
    } catch (err: any) {
      setError(err.message || "Failed to analyze problem")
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5" /> Problem Reframing & Base Reality
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            First Principles Engine
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Break through false assumptions. Drill down with 5-Whys recursive deconstruction, invert the problem to find protective heuristics, and map causal feedback loops.
          </p>
        </div>

        {/* Input */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="p-2 rounded-2xl bg-white border border-slate-300 shadow-lg flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              className="w-full rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 outline-none text-xs md:text-sm font-medium"
              placeholder="e.g. Why is it so hard to transition commuters to public transit?"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
            />
            <button
              onClick={runAnalysis}
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md transition disabled:bg-teal-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              {loading ? "Deconstructing..." : "Deconstruct Reality"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-8">
            {error}
          </div>
        )}

        {fpData && (
          <div className="space-y-10 animate-in fade-in duration-500">
            {/* Breakthrough Reframing Hero */}
            <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-teal-900 to-slate-900 text-white shadow-xl">
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-300 mb-2">
                <Sparkles className="w-4 h-4" /> Breakthrough Paradigm Shift
              </span>
              <h2 className="text-xl md:text-2xl font-black text-white leading-tight">
                "{fpData.breakthroughReframing}"
              </h2>
            </div>

            {/* 5-Whys Deep Tree */}
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-lg">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 mb-6 flex items-center gap-2">
                <GitMerge className="w-4 h-4 text-teal-600" /> 5-Whys Recursive Deconstruction
              </h3>

              <div className="space-y-3 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-teal-200">
                {fpData.fiveWhys?.map((w: any) => (
                  <div key={w.level} className="relative pl-10">
                    <div className="absolute left-2 top-3 w-4 h-4 rounded-full bg-teal-600 text-white text-[10px] font-black flex items-center justify-center -translate-x-1/2">
                      {w.level}
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <span className="text-xs font-bold text-teal-700 block mb-0.5">{w.why}</span>
                      <p className="text-xs text-slate-600 leading-relaxed">{w.insight}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inversion Thinking & Systems Dynamics */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Inversion */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-lg">
                <h3 className="text-xs font-bold uppercase tracking-wider text-rose-800 mb-3 flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-rose-600" /> Inversion Thinking (Anti-Goal)
                </h3>
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900 mb-4">
                  ⚠️ {fpData.inversion?.antiGoal}
                </div>
                <ul className="space-y-2 text-xs text-slate-600 mb-4">
                  {fpData.inversion?.destructiveActions?.map((act: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">✕</span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
                <div className="p-3 rounded-xl bg-slate-100 text-[11px] font-semibold text-slate-700 border border-slate-200">
                  🛡️ <strong>Inversion Rule:</strong> {fpData.inversion?.inversionRule}
                </div>
              </div>

              {/* Systems Feedback Loops */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-lg">
                <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800 mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-teal-600" /> Causal Feedback Dynamics
                </h3>
                <div className="space-y-2.5">
                  {fpData.systemsLoops?.map((loop: any, idx: number) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between gap-3">
                      <div className="font-medium text-slate-800">
                        <span>{loop.from}</span>
                        <span className="mx-2 text-teal-600 font-bold">$\to$</span>
                        <span>{loop.to}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-200 whitespace-nowrap">
                        {loop.relationship}
                      </span>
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
