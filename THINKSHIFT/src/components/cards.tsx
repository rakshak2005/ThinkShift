import { useNavigate } from "react-router-dom";

type Card = {
  title: string;
  subtitle: string;
  image: string;
  badge: string;
  accent: string;
  route: string;
  status?: string;
};

const cards: Card[] = [
  {
    title: "Developed-Countries Thinking",
    subtitle: "Problem DNA + Japan, Germany, Singapore, Sweden, Switzerland Benchmarks",
    image: "https://images.unsplash.com/photo-1531819177115-428566ccfb50?w=500&auto=format&fit=crop&q=60",
    badge: "🌍",
    accent: "from-blue-700 to-blue-500",
    route: "/developed-thinking",
    status: "Active Suite"
  },
  {
    title: "Adapt It To My City",
    subtitle: "Translate Global Best Practices into Local City Constraints & Roadmaps",
    image: "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?w=500&auto=format&fit=crop&q=60",
    badge: "📍",
    accent: "from-emerald-700 to-emerald-500",
    route: "/adapt-city",
    status: "Localization Engine"
  },
  {
    title: "AI Solution Simulator",
    subtitle: "Interactive Sliders: Budget, Gov Will, Timeline & Dynamic Impact Modeling",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=60",
    badge: "🎛️",
    accent: "from-purple-700 to-purple-500",
    route: "/simulator",
    status: "Predictive Modeler"
  },
  {
    title: "Solution Battle Arena",
    subtitle: "4-Way Solution Clash with Multi-Agent AI Debate Room & Judge Verdict",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&auto=format&fit=crop&q=60",
    badge: "⚔️",
    accent: "from-rose-700 to-rose-500",
    route: "/battle-arena",
    status: "Dialectic Arena"
  },
  {
    title: "First Principles & Reframing",
    subtitle: "5-Whys Deep Tree, Inversion Thinking & Causal Systems Feedback Loops",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcwjkNR7cTOQNWwRI2NqLw-f3MkkNAaDXJmA&s",
    badge: "🔬",
    accent: "from-teal-700 to-teal-500",
    route: "/first-principles",
    status: "Base Reality"
  },
  {
    title: "Winners & High-Leverage Models",
    subtitle: "Founder, Investor, Systems Architect Lenses, Asymmetric Upside & 80/20",
    image: "https://images.unsplash.com/photo-1630227086336-b0f3440702cd?w=500&auto=format&fit=crop&q=60",
    badge: "🏆",
    accent: "from-amber-600 to-amber-500",
    route: "/mental-models",
    status: "Mental Models"
  },
  {
    title: "Personal Decision Solver",
    subtitle: "Career & Life Crossroads Multi-Score Matrix with Regret Minimization",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&auto=format&fit=crop&q=60",
    badge: "🎯",
    accent: "from-indigo-700 to-indigo-500",
    route: "/personal-solver",
    status: "Personal Decision"
  },
  {
    title: "Decision Journal & Calibration",
    subtitle: "Persistent Log, 6-Month Review Reminders & Cognitive Bias Tracking",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=500&auto=format&fit=crop&q=60",
    badge: "📖",
    accent: "from-cyan-700 to-cyan-500",
    route: "/decision-journal",
    status: "Outcome Tracker"
  },
  {
    title: "ThinkShift Knowledge Graph",
    subtitle: "Relational Node Topology: Problems $\\to$ Causes $\\to$ Policies $\\to$ Outcomes",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop&q=60",
    badge: "🕸️",
    accent: "from-slate-800 to-slate-700",
    route: "/knowledge-graph",
    status: "Knowledge Graph"
  }
];

function Cards() {
  const navigate = useNavigate();

  return (
    <section id="lens-cards" className="w-full max-w-7xl mx-auto px-4 sm:px-6 my-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          Choose Your Thinking Lens & Decision Engine
        </h2>
        <p className="text-sm text-slate-600 mt-2">
          From macro civic policy to venture leverage and personal career crossroads.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            onClick={() => navigate(card.route)}
            className="group rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-slate-200 flex flex-col justify-between"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={card.image}
                alt={card.title}
                className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className={`absolute top-0 left-0 right-0 p-4 bg-gradient-to-b ${card.accent} text-white`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{card.badge}</span>
                    <h3 className="text-base font-black tracking-tight">{card.title}</h3>
                  </div>
                  {card.status && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md">
                      {card.status}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between bg-white">
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {card.subtitle}
              </p>
              <div className="flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
                <span>Launch Engine</span>
                <span className="group-hover:translate-x-1 transition">→</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Cards;
