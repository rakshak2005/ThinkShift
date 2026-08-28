import { Link, useLocation } from "react-router-dom"
import { 
  Compass, 
  Globe2, 
  Sliders, 
  Swords, 
  Cpu, 
  BrainCircuit, 
  UserCheck, 
  BookOpenCheck,
  Share2
} from "lucide-react"

export default function Navbar() {
  const location = useLocation()

  const links = [
    { name: "Global Lenses", path: "/developed-thinking", icon: Globe2 },
    { name: "Adapt To City", path: "/adapt-city", icon: Compass },
    { name: "AI Simulator", path: "/simulator", icon: Sliders },
    { name: "Debate Arena", path: "/battle-arena", icon: Swords },
    { name: "First Principles", path: "/first-principles", icon: Cpu },
    { name: "Mental Models", path: "/mental-models", icon: BrainCircuit },
    { name: "Personal Solver", path: "/personal-solver", icon: UserCheck },
    { name: "Decision Journal", path: "/decision-journal", icon: BookOpenCheck },
    { name: "Knowledge Graph", path: "/knowledge-graph", icon: Share2 }
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-500 flex items-center justify-center text-white font-black text-lg shadow-md group-hover:scale-105 transition">
            TS
          </div>
          <div>
            <span className="font-extrabold text-lg text-slate-900 tracking-tight block leading-none">
              Think<span className="text-blue-600">Shift</span>
            </span>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
              Problem Intelligence
            </span>
          </div>
        </Link>

        {/* Scrollable nav links */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto py-1">
          {links.map((link) => {
            const Icon = link.icon
            const active = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  active
                    ? "bg-blue-50 text-blue-700 border border-blue-200/80 shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? "text-blue-600" : "text-slate-500"}`} />
                {link.name}
              </Link>
            )
          })}
        </nav>

        {/* Mobile Quick Dropdown / Action */}
        <div className="flex lg:hidden">
          <Link
            to="/developed-thinking"
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white"
          >
            Explore Lenses
          </Link>
        </div>
      </div>
    </header>
  )
}
