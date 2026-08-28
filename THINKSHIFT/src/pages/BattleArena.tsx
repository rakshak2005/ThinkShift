import { useState } from "react"
import Navbar from "../components/Navbar"
import { API_BASE_URL } from "../config"
import { Swords, Trophy, MessageSquare, ArrowRight, ShieldCheck, Zap } from "lucide-react"

export default function BattleArena() {
  const [problem, setProblem] = useState("Urban peak hour traffic congestion and high single-occupancy vehicle usage")
  const [loading, setLoading] = useState(false)
  const [arenaData, setArenaData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const startDebate = async () => {
    if (!problem.trim()) return
    setLoading(true)
    setError(null)
    setArenaData(null)

    try {
      const res = await fetch(`${API_BASE_URL}/api/battle-arena`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Debate failed")
      setArenaData(data)
    } catch (err: any) {
      setError(err.message || "Failed to generate Battle Arena")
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Swords className="w-3.5 h-3.5" /> Multi-Strategy Clash & AI Debate Room
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Solution Battle Arena
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Watch competing strategic paradigms clash. Economists, Urban Planners, Skeptics, and Citizen Advocates debate the trade-offs before an AI Judge awards the winning verdict.
          </p>
        </div>

        {/* Problem Input */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="p-2 rounded-2xl bg-white border border-slate-300 shadow-lg flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              className="w-full rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 outline-none text-xs md:text-sm font-medium"
              placeholder="e.g. How to resolve urban traffic gridlock without infinite road widening..."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
            />
            <button
              onClick={startDebate}
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md transition disabled:bg-rose-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Debating...</span>
                </>
              ) : (
                <>
                  <span>Launch Arena</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-8">
            {error}
          </div>
        )}

        {arenaData && (
          <div className="space-y-10 animate-in fade-in duration-500">
            {/* 1. Competing Strategies Grid */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-rose-600" /> Competing Strategic Contenders
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {arenaData.solutions?.map((sol: any) => (
                  <div
                    key={sol.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      arenaData.finalVerdict?.winningStrategyId === sol.id
                        ? "bg-gradient-to-b from-amber-50 to-white border-amber-300 shadow-md ring-2 ring-amber-400"
                        : "bg-white border-slate-200 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="w-7 h-7 rounded-lg bg-slate-900 text-white font-black text-xs flex items-center justify-center">
                        {sol.id}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {sol.tag}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-xs mb-1.5">{sol.title}</h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{sol.approach}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Live AI Debate Transcript Room */}
            <div className="p-6 md:p-8 rounded-3xl bg-slate-900 text-white shadow-xl">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-800 mb-6">
                <MessageSquare className="w-5 h-5 text-rose-400" />
                <div>
                  <h3 className="font-black text-lg tracking-tight">AI Multi-Agent Debate Arena</h3>
                  <span className="text-[11px] text-slate-400">Live Dialectic Cross-Examination</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {arenaData.debateRounds?.map((round: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-start gap-4">
                    <span className="text-2xl p-2 rounded-xl bg-slate-700 flex-shrink-0">{round.avatar}</span>
                    <div>
                      <div className="text-xs font-bold text-rose-300 uppercase tracking-wide mb-1">
                        {round.agent}
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">{round.statement}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 3. Final Scored Verdict */}
              {arenaData.finalVerdict && (
                <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-indigo-500/20 border border-amber-400/40">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-white/10 mb-4">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-6 h-6 text-amber-400" />
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300 block">
                          Judge AI Final Ruling
                        </span>
                        <h4 className="text-lg font-black text-white">
                          Winner: Strategy {arenaData.finalVerdict.winningStrategyId} — {arenaData.finalVerdict.winningStrategyTitle}
                        </h4>
                      </div>
                    </div>
                    <span className="text-3xl font-black text-amber-400">
                      {arenaData.finalVerdict.overallScore}/100
                    </span>
                  </div>

                  <p className="text-xs text-slate-200 leading-relaxed mb-4">
                    {arenaData.finalVerdict.rationale}
                  </p>

                  <div className="flex items-center gap-2 text-[11px] text-amber-200/90 font-medium">
                    <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span><strong>Accepted Trade-offs:</strong> {arenaData.finalVerdict.tradeoffs}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
