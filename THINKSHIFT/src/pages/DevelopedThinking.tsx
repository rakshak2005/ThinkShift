import { useState } from "react"
import Navbar from "../components/Navbar"
import { ProblemDNAView, type ProblemDNA } from "../components/ProblemDNAView"
import { API_BASE_URL } from "../config"
import { 
  Sparkles, 
  BookOpen, 
  ShieldCheck, 
  TrendingUp, 
  ArrowRight, 
  AlertTriangle 
} from "lucide-react"

interface CountryDNA {
  title: string
  governanceStyle: string
  strengths: string[]
  weaknesses: string[]
  solution: string
  transferablePrinciples: { name: string; description: string }[]
  evidence?: {
    source: string
    historicalCase: string
    confidence: number
  }
}

interface AgentPerspective {
  name: string
  badge: string
  thesis: string
  analysis: string
}

interface MultiAgentData {
  agents: AgentPerspective[]
  judgeSynthesis: {
    overallScore: number
    strategicConsensus: string
    highestLeverageAction: string
    biggestRisk: string
  }
}

const countries = [
  { name: "Japan", code: "jp", accent: "from-blue-600 to-indigo-700", border: "border-blue-200", bg: "bg-blue-50/40" },
  { name: "Germany", code: "de", accent: "from-amber-600 to-yellow-600", border: "border-amber-200", bg: "bg-amber-50/40" },
  { name: "Singapore", code: "sg", accent: "from-rose-600 to-red-700", border: "border-rose-200", bg: "bg-rose-50/40" },
  { name: "Sweden", code: "se", accent: "from-sky-600 to-cyan-700", border: "border-sky-200", bg: "bg-sky-50/40" },
  { name: "Switzerland", code: "ch", accent: "from-emerald-600 to-teal-700", border: "border-emerald-200", bg: "bg-emerald-50/40" }
]

export default function DevelopedThinking() {
  const [problem, setProblem] = useState("")
  const [problemDna, setProblemDna] = useState<ProblemDNA | null>(null)
  const [multiAgentData, setMultiAgentData] = useState<MultiAgentData | null>(null)
  const [countryAnswers, setCountryAnswers] = useState<Record<string, CountryDNA> | null>(null)
  const [activeTab, setActiveTab] = useState<"countries" | "multiAgent">("countries")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const analyzeProblem = async () => {
    if (!problem.trim()) return

    setLoading(true)
    setError(null)
    setProblemDna(null)
    setMultiAgentData(null)
    setCountryAnswers(null)

    try {
      // 1. Extract Problem DNA
      const dnaRes = await fetch(`${API_BASE_URL}/api/problem-dna`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem })
      })
      const dnaData = await dnaRes.json()
      if (!dnaRes.ok) throw new Error(dnaData.error || "Problem DNA extraction failed")
      setProblemDna(dnaData)

      // 2. Fetch Multi-Agent pipeline & Country DNA in parallel
      const [agentRes, countryRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/multi-agent-analyze`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ problem, problemDna: dnaData })
        }),
        fetch(`${API_BASE_URL}/developed-thinking-ai`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ problem })
        })
      ])

      const agentData = await agentRes.json()
      const cData = await countryRes.json()

      if (!agentRes.ok) throw new Error(agentData.error || "Multi-Agent analysis failed")
      if (!countryRes.ok) throw new Error(cData.error || "Country analysis failed")

      setMultiAgentData(agentData)
      setCountryAnswers(cData)
    } catch (err: any) {
      console.error(err)
      setError(err.message || "Failed to process analysis. Please check your backend connection.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Global Governance & Intelligence Pipeline
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Developed Countries Thinking
          </h1>
          <p className="text-slate-600 text-base">
            Deconstruct complex local & civic challenges into structured Problem DNA, benchmark against top 5 global governance doctrines, and synthesize multi-agent intelligence.
          </p>
        </div>

        {/* Input Area */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="p-2 rounded-2xl bg-white border border-slate-300 shadow-lg flex flex-col sm:flex-row gap-2">
            <textarea
              rows={2}
              className="w-full resize-none rounded-xl px-4 py-3 text-slate-800 placeholder-slate-400 outline-none text-sm"
              placeholder="e.g. Bengaluru traffic is getting worse due to rapid urbanization and public transport gaps..."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
            />
            <button
              onClick={analyzeProblem}
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition disabled:bg-blue-300 flex items-center justify-center gap-2 whitespace-nowrap self-stretch sm:self-auto cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <span>Run Intelligence</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* 1. Problem DNA Section */}
        {problemDna && <ProblemDNAView dna={problemDna} />}

        {/* Results View Switcher */}
        {(countryAnswers || multiAgentData) && (
          <div className="mb-8 flex justify-center">
            <div className="inline-flex rounded-xl bg-slate-200 p-1">
              <button
                onClick={() => setActiveTab("countries")}
                className={`px-5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === "countries"
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                🌍 Country DNA Intelligence (5 Benchmarks)
              </button>
              <button
                onClick={() => setActiveTab("multiAgent")}
                className={`px-5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === "multiAgent"
                    ? "bg-white text-blue-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                🤖 Multi-Agent Reasoning Committee & Verdict
              </button>
            </div>
          </div>
        )}

        {/* Tab 1: Country DNA Grid */}
        {activeTab === "countries" && countryAnswers && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {countries.map((c) => {
              const data = countryAnswers[c.name]
              if (!data) return null
              return (
                <div
                  key={c.name}
                  className={`rounded-3xl border ${c.border} ${c.bg} p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between`}
                >
                  <div>
                    {/* Country Header */}
                    <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200/80">
                      <div className="flex items-center gap-3">
                        <img
                          src={`https://flagcdn.com/w40/${c.code}.png`}
                          alt={c.name}
                          className="w-8 h-8 rounded-full object-cover shadow-sm border border-white"
                        />
                        <div>
                          <h3 className="font-extrabold text-slate-900 text-base">{c.name}</h3>
                          <span className="text-[11px] font-semibold text-slate-500">{data.governanceStyle}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold px-2 py-1 rounded-md bg-white border border-slate-200 text-slate-700">
                        {data.evidence?.confidence || 90}% Match
                      </span>
                    </div>

                    {/* Doctrine Title */}
                    <div className="mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                        Governance Doctrine
                      </span>
                      <h4 className="text-sm font-bold text-slate-800">{data.title}</h4>
                    </div>

                    {/* Solution Paragraph */}
                    <div className="mb-4 bg-white/80 p-4 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed">
                      {data.solution}
                    </div>

                    {/* Transferable Principles */}
                    <div className="mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                        Transferable Principles
                      </span>
                      <div className="space-y-1.5">
                        {data.transferablePrinciples?.map((p, idx) => (
                          <div key={idx} className="bg-white p-2.5 rounded-lg border border-slate-200 text-xs">
                            <span className="font-bold text-slate-800 block mb-0.5">{p.name}</span>
                            <span className="text-slate-600 text-[11px] leading-tight block">{p.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Evidence & Grounding Layer */}
                  {data.evidence && (
                    <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                        <span>{data.evidence.source}</span>
                      </div>
                      <span className="italic">{data.evidence.historicalCase}</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Tab 2: Multi-Agent Reasoning Committee */}
        {activeTab === "multiAgent" && multiAgentData && (
          <div className="space-y-8">
            {/* Judge Synthesis Banner */}
            <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-indigo-800/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-xl font-bold">
                    ⚖️
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold tracking-tight">Judge & Synthesis Committee Verdict</h3>
                    <span className="text-xs text-indigo-300">Multi-Agent Deliberation Score</span>
                  </div>
                </div>
                <div className="text-3xl font-black text-emerald-400">
                  {multiAgentData.judgeSynthesis.overallScore}/100
                </div>
              </div>

              <p className="text-sm text-indigo-100 mb-6 leading-relaxed">
                {multiAgentData.judgeSynthesis.strategicConsensus}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-indigo-900/40 border border-indigo-700/50">
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-emerald-300 mb-1">
                    <TrendingUp className="w-4 h-4" /> Highest-Leverage Action
                  </span>
                  <p className="text-xs text-slate-200">{multiAgentData.judgeSynthesis.highestLeverageAction}</p>
                </div>
                <div className="p-4 rounded-xl bg-indigo-900/40 border border-indigo-700/50">
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase text-rose-300 mb-1">
                    <ShieldCheck className="w-4 h-4" /> Critical Failure Mode Risk
                  </span>
                  <p className="text-xs text-slate-200">{multiAgentData.judgeSynthesis.biggestRisk}</p>
                </div>
              </div>
            </div>

            {/* Individual Agents Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {multiAgentData.agents.map((agent, idx) => (
                <div key={idx} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl p-2 rounded-xl bg-slate-100">{agent.badge}</span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{agent.name}</h4>
                      <span className="text-[11px] font-semibold text-blue-600">{agent.thesis}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                    {agent.analysis}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
