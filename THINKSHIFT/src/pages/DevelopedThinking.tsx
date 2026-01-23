import { useState } from "react"

const countries = [
  { name: "Japan", code: "jp", accent: "from-blue-200/70 to-blue-50", border: "border-blue-300" },
  { name: "Germany", code: "de", accent: "from-yellow-200/70 to-yellow-50", border: "border-yellow-300" },
  { name: "Singapore", code: "sg", accent: "from-red-200/70 to-red-50", border: "border-red-300" },
  { name: "Sweden", code: "se", accent: "from-sky-200/70 to-sky-50", border: "border-sky-300" },
  { name: "Switzerland", code: "ch", accent: "from-orange-200/70 to-orange-50", border: "border-orange-300" }
]

type AnswerMap = Record<string, { title: string; solution: string }>

export default function DevelopedThinking() {
  const [problem, setProblem] = useState("")
  const [answers, setAnswers] = useState<AnswerMap | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const askAI = async () => {
    if (!problem.trim()) return

    setLoading(true)
    setError(null)
    setAnswers(null)

    try {
      const res = await fetch("https://thinkshift-backend.onrender.com/developed-thinking-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problem })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong")
      }

      setAnswers(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 px-6 py-14">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-10 text-slate-800">
          Developed Countries Thinking
        </h1>

        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
          <textarea
            rows={2}
            className="w-full md:w-[520px] resize-none rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Describe your city/persnal problems to see how other developed countries solve these "
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
          />

          <button
            onClick={askAI}
            disabled={loading}
            className="h-[52px] px-8 rounded-xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 disabled:bg-blue-300 transition-all"
          >
            {loading ? "Thinking..." : "Analyze Solutions"}
          </button>
        </div>

        
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg max-w-2xl mx-auto">
            {error}
          </div>
        )}

        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {countries.map((country) => {
            const data = answers?.[country.name]

            return (
              <div
                key={country.name}
                className={`
                  rounded-2xl border ${country.border}
                  bg-gradient-to-b ${country.accent}
                  p-6 shadow-lg transition-all
                  ${data ? "hover:-translate-y-1 hover:shadow-xl" : "opacity-85"}
                `}
              >
                
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full overflow-hidden border bg-white shadow-sm">
                    <img
                      src={`https://flagcdn.com/w40/${country.code}.png`}
                      alt={country.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="font-bold text-slate-800 text-lg">
                    {country.name}
                  </h3>
                </div>

                
                <p className="font-semibold text-xs mb-3 text-slate-700 uppercase tracking-wide">
                  {loading
                    ? "Analyzing approach..."
                    : data
                    ? data.title
                    : "Awaiting input"}
                </p>

                
                <p className="text-sm text-slate-600 leading-relaxed">
                  {loading
                    ? "Experts are evaluating governance models, infrastructure, and long-term policy impacts..."
                    : data
                    ? data.solution
                    : "Enter a problem above to see how this country would approach solving it."}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
