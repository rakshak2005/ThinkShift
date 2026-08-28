import { useState, useEffect } from "react"
import Navbar from "../components/Navbar"
import { BookOpenCheck, CheckCircle2, Trash2 } from "lucide-react"

interface DecisionRecord {
  id: string
  date: string
  problem: string
  recommendation: string
  confidence: number
  overallScore: number
  userDecision: string
  status: string
  actualOutcome?: string
  predictionDelta?: string
}

export default function DecisionJournal() {
  const [decisions, setDecisions] = useState<DecisionRecord[]>([])
  const [activeReviewId, setActiveReviewId] = useState<string | null>(null)
  const [outcomeInput, setOutcomeInput] = useState("")

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("thinkshift_decisions") || "[]")
    if (data.length === 0) {
      // Seed initial example if empty
      const initial: DecisionRecord[] = [
        {
          id: "1",
          date: "27 Aug 2026",
          problem: "Transition from monolithic backend to edge multi-agent pipeline",
          recommendation: "Execute Migration in 2-week Sprint",
          confidence: 84,
          overallScore: 88,
          userDecision: "Accepted & Deployed",
          status: "Calibrated",
          actualOutcome: "Latency decreased by 35% with zero downtime. Initial complexity higher than estimated.",
          predictionDelta: "Prediction Error: +8% (Slight underestimation of test suite setup time)"
        }
      ]
      localStorage.setItem("thinkshift_decisions", JSON.stringify(initial))
      setDecisions(initial)
    } else {
      setDecisions(data)
    }
  }, [])

  const deleteDecision = (id: string) => {
    const filtered = decisions.filter((d) => d.id !== id)
    setDecisions(filtered)
    localStorage.setItem("thinkshift_decisions", JSON.stringify(filtered))
  }

  const saveOutcome = (id: string) => {
    if (!outcomeInput.trim()) return
    const updated = decisions.map((d) => {
      if (d.id === id) {
        return {
          ...d,
          actualOutcome: outcomeInput,
          status: "Calibrated",
          predictionDelta: "Calibrated vs Model Expectation"
        }
      }
      return d
    })
    setDecisions(updated)
    localStorage.setItem("thinkshift_decisions", JSON.stringify(updated))
    setActiveReviewId(null)
    setOutcomeInput("")
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpenCheck className="w-3.5 h-3.5" /> Decision History & Outcome Calibration
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Decision Journal & Feedback Loops
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Track decisions, record actual outcomes after 3-6 months, and calibrate cognitive biases (e.g. over-optimism vs. implementation risk underestimation).
          </p>
        </div>

        {/* Bias Calibration Insight Box */}
        <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-xl mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">
              Cognitive Calibration Engine
            </span>
            <h3 className="text-lg font-black text-white">Identified Reasoning Tendency</h3>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Based on historical logs: Your strategic intuition has high conviction on technical upside (88%), but past entries show an average <strong>12% underestimation</strong> of multi-agency coordination time.
            </p>
          </div>
          <div className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400/30 text-xs font-bold text-cyan-300 whitespace-nowrap">
            Calibration Score: 84%
          </div>
        </div>

        {/* List of Saved Decisions */}
        <div className="space-y-4">
          {decisions.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-lg transition-all"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                    📅 {item.date}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${
                    item.status === "Calibrated" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                  }`}>
                    {item.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Model Confidence: </span>
                  <span className="text-xs font-extrabold text-blue-600">{item.confidence}%</span>
                  <button
                    onClick={() => deleteDecision(item.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 transition ml-2 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-2">{item.problem}</h3>
              
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 mb-4">
                <strong>ThinkShift Recommendation:</strong> {item.recommendation}
              </div>

              {/* Outcome or Review Prompt */}
              {item.actualOutcome ? (
                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Real-World Outcome (6-Month Calibration):</span>
                  </div>
                  <p>{item.actualOutcome}</p>
                  {item.predictionDelta && (
                    <span className="text-[10px] font-bold text-emerald-700 block mt-1">
                      📊 {item.predictionDelta}
                    </span>
                  )}
                </div>
              ) : (
                <div>
                  {activeReviewId === item.id ? (
                    <div className="space-y-3 pt-2">
                      <textarea
                        rows={2}
                        value={outcomeInput}
                        onChange={(e) => setOutcomeInput(e.target.value)}
                        placeholder="What actually occurred? (e.g. Completed with 10% higher cost, but solved root bottleneck)"
                        className="w-full rounded-xl border border-slate-300 p-3 text-xs outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => saveOutcome(item.id)}
                          className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold text-xs cursor-pointer"
                        >
                          Save Outcome & Calibrate
                        </button>
                        <button
                          onClick={() => setActiveReviewId(null)}
                          className="px-4 py-2 rounded-lg bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveReviewId(item.id)
                        setOutcomeInput("")
                      }}
                      className="px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs border border-blue-200 transition cursor-pointer"
                    >
                      + Log 6-Month Actual Outcome & Calibrate
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
