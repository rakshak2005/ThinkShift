import { useState } from "react"
import Navbar from "../components/Navbar"
import { API_BASE_URL } from "../config"
import { UserCheck, ArrowRight } from "lucide-react"

export default function PersonalSolver() {
  const [decisionProblem, setDecisionProblem] = useState("Should I leave my stable corporate engineering job to join an early-stage AI climate startup as founding engineer?")
  const [options, setOptions] = useState("Option A: Stay in corporate role with safe promotion track\nOption B: Join AI startup with equity and high risk")
  const [constraints, setConstraints] = useState("6 months emergency fund, desire high learning curve, low tolerance for 80hr burnouts beyond 1 yr")
  const [loading, setLoading] = useState(false)
  const [decisionData, setDecisionData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [savedSuccess, setSavedSuccess] = useState(false)

  const analyzeDecision = async () => {
    if (!decisionProblem.trim()) return
    setLoading(true)
    setError(null)
    setDecisionData(null)
    setSavedSuccess(false)

    try {
      const res = await fetch(`${API_BASE_URL}/api/personal-decision`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ decisionProblem, options, constraints })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Decision analysis failed")
      setDecisionData(data)
    } catch (err: any) {
      setError(err.message || "Failed to analyze decision")
    } finally {
      setLoading(false)
    }
  }

  const saveToJournal = () => {
    if (!decisionData) return
    const existing = JSON.parse(localStorage.getItem("thinkshift_decisions") || "[]")
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
      problem: decisionProblem,
      recommendation: decisionData.recommendation?.action || "Proceed",
      confidence: decisionData.recommendation?.confidence || 75,
      overallScore: decisionData.scores?.overallScore || 80,
      userDecision: "Pending",
      status: "Active Tracking"
    }
    localStorage.setItem("thinkshift_decisions", JSON.stringify([newEntry, ...existing]))
    setSavedSuccess(true)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold uppercase tracking-wider mb-3">
            <UserCheck className="w-3.5 h-3.5" /> Personal Decision Engineering
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Personal & Career Decision Solver
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Deconstruct career, life, and investment crossroads through multi-lens scoring: Compounding, Regret Minimization, Financial Asymmetry, and Reversible Downside.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-xl mb-12">
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                The Decision Crossroads
              </label>
              <textarea
                rows={2}
                value={decisionProblem}
                onChange={(e) => setDecisionProblem(e.target.value)}
                className="w-full rounded-xl border border-slate-300 p-3 text-xs md:text-sm font-medium outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="What critical choice are you weighing?"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Options on the Table
                </label>
                <textarea
                  rows={3}
                  value={options}
                  onChange={(e) => setOptions(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-3 text-xs outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Option A vs Option B..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Personal Values & Constraints
                </label>
                <textarea
                  rows={3}
                  value={constraints}
                  onChange={(e) => setConstraints(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-3 text-xs outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. runway, family commitments, risk tolerance..."
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-200">
            <button
              onClick={analyzeDecision}
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition flex items-center gap-2 cursor-pointer disabled:bg-indigo-300"
            >
              {loading ? "Calculating Matrices..." : "Deconstruct Decision"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-8">
            {error}
          </div>
        )}

        {decisionData && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Top Scorecard */}
            <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Decision Matrix
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">{decisionData.decisionTitle}</h3>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Overall Score</span>
                    <span className="text-3xl font-black text-indigo-600">
                      {decisionData.scores?.overallScore}/100
                    </span>
                  </div>
                  <button
                    onClick={saveToJournal}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    {savedSuccess ? "✓ Saved to Journal" : "Save to Decision Journal"}
                  </button>
                </div>
              </div>

              {/* Sub-scores */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
                <ScoreCard label="Career Growth" score={decisionData.scores?.careerGrowth || 80} />
                <ScoreCard label="Financial Upside" score={decisionData.scores?.financialUpside || 75} />
                <ScoreCard label="Learning Velocity" score={decisionData.scores?.learningVelocity || 90} />
                <ScoreCard label="Risk Buffer" score={decisionData.scores?.riskTolerance || 65} />
                <ScoreCard label="Life Harmony" score={decisionData.scores?.workLifeHarmony || 70} />
              </div>

              {/* Multi-Lens Breakdown */}
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {decisionData.lensAnalysis?.map((l: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-xs font-bold text-indigo-700 block mb-1">{l.lens}</span>
                    <p className="text-xs text-slate-600 leading-relaxed">{l.verdict}</p>
                  </div>
                ))}
              </div>

              {/* Final Recommendation Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 block mb-0.5">
                    Recommended Action ({decisionData.recommendation?.confidence}% Confidence)
                  </span>
                  <h4 className="text-lg font-black text-white">{decisionData.recommendation?.action}</h4>
                  <p className="text-xs text-indigo-200 mt-1">
                    <strong>Next 48hr Micro-Step:</strong> {decisionData.recommendation?.criticalNextStep}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

function ScoreCard({ label, score }: { label: string; score: number }) {
  return (
    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
      <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">{label}</span>
      <span className="text-xl font-black text-indigo-600 font-mono">{score}</span>
    </div>
  )
}
