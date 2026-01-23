import example from "../assets/image.png";
import {
  Image as ImageIcon,
  GraduationCap,
  Building2,
  Users,
  TrendingUp,
  Share2,
  Layers,
  Sparkles
} from "lucide-react"

export function ThinkShiftExtras() {
  return (
    <section className="mt-16 p-10 space-y-20">

      
      <div className="rounded-3xl bg-slate-50 p-8">
        <div className="text-center mb-10">
          <h3 className="flex items-center justify-center gap-2 text-2xl font-semibold text-slate-800">
            <ImageIcon className="text-blue-600" />
            Example: One Problem, Many Perspectives
          </h3>
          <p className="mt-3 text-slate-600 max-w-3xl mx-auto">
            See how a single real-world problem can be viewed and solved
            differently when analyzed through global, winner, and systems-thinking lenses.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border bg-white shadow-sm">
          <img
            src={example}   
            alt="ThinkShift example"
            className="w-full object-cover"
          />
        </div>
      </div>

      
      <div>
        <h3 className="text-center text-2xl font-semibold text-slate-800 mb-10">
          Why ThinkShift Is Important
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ImpactCard
            icon={<GraduationCap className="text-indigo-600" />}
            title="Education"
            desc="Moves learning beyond memorization. Students learn by comparing real-world solutions, improving critical thinking and decision-making skills."
          />

          <ImpactCard
            icon={<Building2 className="text-emerald-600" />}
            title="City Improvement"
            desc="Helps citizens and planners understand how successful cities solve traffic, housing, sustainability, and infrastructure challenges."
          />

          <ImpactCard
            icon={<TrendingUp className="text-amber-600" />}
            title="Loser → Winner Mindset"
            desc="Shifts thinking from helplessness to strategy. Users learn how winners reframe problems and focus on leverage, systems, and outcomes."
          />

          <ImpactCard
            icon={<Users className="text-blue-600" />}
            title="Collective Thinking"
            desc="Encourages exchanging ideas, learning from others’ questions, and seeing problems through multiple perspectives."
          />
        </div>
      </div>

      
      <div className="rounded-3xl bg-slate-50 p-8">
        <h3 className="text-center text-2xl font-semibold text-slate-800 mb-10">
          Future Upgrades & Vision
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FutureCard
            icon={<Layers className="text-purple-600" />}
            title="More Thinking Lenses"
            desc="Add lenses like developing-country thinking, sustainability, crisis management, economic impact, and human-centered design."
          />

          <FutureCard
            icon={<Share2 className="text-blue-600" />}
            title="Social Media Integration"
            desc="Share problems and insights publicly, discuss solutions, and learn from community-driven perspectives."
          />

          <FutureCard
            icon={<Sparkles className="text-emerald-600" />}
            title="Personalized Insights"
            desc="AI adapts responses based on your city, background, interests, and goals."
          />

          <FutureCard
            icon={<Users className="text-indigo-600" />}
            title="Community Knowledge Base"
            desc="Build a public library of problems, solutions, and thinking patterns from around the world."
          />

          <FutureCard
            icon={<Building2 className="text-amber-600" />}
            title="Institutions & Cities"
            desc="Use ThinkShift in schools, universities, NGOs, and city planning departments."
          />
        </div>
      </div>

    </section>
  )
}



function ImpactCard({
  icon,
  title,
  desc
}: {
  icon: React.ReactNode
  title: string
  desc: string
}) {
  return (
    <div className="rounded-2xl bg-white border p-6 shadow-sm">
      <div className="mb-3">{icon}</div>
      <h4 className="font-semibold text-slate-800">{title}</h4>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
    </div>
  )
}

function FutureCard({
  icon,
  title,
  desc
}: {
  icon: React.ReactNode
  title: string
  desc: string
}) {
  return (
    <div className="rounded-2xl bg-white border p-6 shadow-sm">
      <div className="mb-3">{icon}</div>
      <h4 className="font-semibold text-slate-800">{title}</h4>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
    </div>
  )
}
