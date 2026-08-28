import { useState } from "react"
import Navbar from "../components/Navbar"
import { Share2, Network, Info } from "lucide-react"

interface Node {
  id: string
  label: string
  category: "problem" | "cause" | "stakeholder" | "policy" | "country" | "outcome"
  description: string
  x: number
  y: number
}

interface Edge {
  from: string
  to: string
  label: string
}

const initialNodes: Node[] = [
  { id: "1", label: "Urban Traffic Congestion", category: "problem", description: "Severe arterial road gridlock in high-growth metro", x: 450, y: 150 },
  { id: "2", label: "Last-Mile Feeder Gaps", category: "cause", description: "Inadequate micro-mobility to mass transit hubs", x: 250, y: 280 },
  { id: "3", label: "High Single-Occupancy Cars", category: "cause", description: "Subsidized private vehicle parking and unpriced road access", x: 650, y: 280 },
  { id: "4", label: "Transit Authority & Commuters", category: "stakeholder", description: "Daily office commuters, city bus fleets, metro agencies", x: 150, y: 420 },
  { id: "5", label: "Electronic Road Pricing (ERP)", category: "policy", description: "Dynamic variable congestion charges based on real-time flow", x: 650, y: 440 },
  { id: "6", label: "Singapore Benchmark", category: "country", description: "LTA integrated smart mobility & transit licensing quotas", x: 800, y: 550 },
  { id: "7", label: "Japan Transit-Oriented Dev", category: "country", description: "Dense rail station hubs with high pedestrian walkability", x: 250, y: 550 },
  { id: "8", label: "32% Commute Speed Uplift", category: "outcome", description: "Measurable reduction in peak corridor journey times", x: 500, y: 620 }
]

const initialEdges: Edge[] = [
  { from: "1", to: "2", label: "root cause" },
  { from: "1", to: "3", label: "root cause" },
  { from: "2", to: "4", label: "impacts" },
  { from: "3", to: "5", label: "mitigated by" },
  { from: "5", to: "6", label: "proven in" },
  { from: "2", to: "7", label: "proven in" },
  { from: "6", to: "8", label: "generates" },
  { from: "7", to: "8", label: "generates" }
]

const categoryColors: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  problem: { bg: "bg-red-50", border: "border-red-400", text: "text-red-900", badge: "bg-red-600 text-white" },
  cause: { bg: "bg-amber-50", border: "border-amber-400", text: "text-amber-900", badge: "bg-amber-600 text-white" },
  stakeholder: { bg: "bg-purple-50", border: "border-purple-400", text: "text-purple-900", badge: "bg-purple-600 text-white" },
  policy: { bg: "bg-blue-50", border: "border-blue-400", text: "text-blue-900", badge: "bg-blue-600 text-white" },
  country: { bg: "bg-emerald-50", border: "border-emerald-400", text: "text-emerald-900", badge: "bg-emerald-600 text-white" },
  outcome: { bg: "bg-cyan-50", border: "border-cyan-400", text: "text-cyan-900", badge: "bg-cyan-600 text-white" }
}

export default function KnowledgeGraph() {
  const [nodes] = useState<Node[]>(initialNodes)
  const [edges] = useState<Edge[]>(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(initialNodes[0])
  const [filterCategory, setFilterCategory] = useState<string>("all")

  const filteredNodes = filterCategory === "all" ? nodes : nodes.filter(n => n.category === filterCategory)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Share2 className="w-3.5 h-3.5" /> Systems Knowledge Architecture
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            ThinkShift Knowledge Graph
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Visualize relationships across Problems, Root Causes, Key Stakeholders, Policy Mechanisms, Global Country Case Studies, and Measured Outcomes.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {["all", "problem", "cause", "stakeholder", "policy", "country", "outcome"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                filterCategory === cat
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {cat === "all" ? "All Entity Layers" : `${cat}s`}
            </button>
          ))}
        </div>

        {/* Interactive Graph Display & Node Inspector */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Visual Graph View */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-6 shadow-xl min-h-[500px] flex flex-col justify-between">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Network className="w-4 h-4 text-blue-600" /> Relational Entity Topology
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                Click any node to inspect relationship details
              </span>
            </div>

            {/* Node Network Map */}
            <div className="grid sm:grid-cols-2 gap-3 py-6">
              {filteredNodes.map((n) => {
                const isSelected = selectedNode?.id === n.id
                const styling = categoryColors[n.category] || categoryColors.problem
                return (
                  <div
                    key={n.id}
                    onClick={() => setSelectedNode(n)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${styling.bg} ${
                      isSelected ? `ring-2 ring-blue-600 shadow-md ${styling.border}` : "border-slate-200/80 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${styling.badge}`}>
                        {n.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">#{n.id}</span>
                    </div>
                    <h4 className={`text-xs font-extrabold ${styling.text} mb-1`}>{n.label}</h4>
                    <p className="text-[11px] text-slate-600 leading-snug">{n.description}</p>
                  </div>
                )
              })}
            </div>

            {/* Connections Legend */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
              <span><strong>Active Edges:</strong> {edges.length} Causal Links</span>
              <span>• Problem $\to$ Causes $\to$ Policies $\to$ Case Studies $\to$ Outcomes</span>
            </div>
          </div>

          {/* Node Inspector Panel */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-4 border-b border-slate-100 mb-6">
                <Info className="w-4 h-4 text-blue-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Entity Inspector
                </h3>
              </div>

              {selectedNode ? (
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                      Entity Name
                    </span>
                    <h4 className="text-lg font-black text-slate-900">{selectedNode.label}</h4>
                    <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 uppercase">
                      Category: {selectedNode.category}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">
                      Detailed Assessment
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                      {selectedNode.description}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-2">
                      Connected Direct Edges
                    </span>
                    <div className="space-y-2">
                      {edges
                        .filter((e) => e.from === selectedNode.id || e.to === selectedNode.id)
                        .map((e, idx) => (
                          <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700">
                            <span className="font-bold text-blue-600">{e.label.toUpperCase()}</span>: Node #{e.from} $\longleftrightarrow$ Node #{e.to}
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 text-xs text-slate-400">
                  Select a node from the left topology to view full causal associations.
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-slate-100 text-[11px] text-slate-400 text-center">
              Graph updates dynamically with new problem analyses.
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
