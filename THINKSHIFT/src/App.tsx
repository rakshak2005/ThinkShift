import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import WhatIsTs from "./components/whatists"
import Cards from "./components/cards"
import Header from "./components/SectionHeader"
import SocialMedia from "./components/socialmedia"
import Ending from "./components/Ending"
import DevelopedThinking from "./pages/DevelopedThinking"
import AdaptCity from "./pages/AdaptCity"
import Simulator from "./pages/Simulator"
import BattleArena from "./pages/BattleArena"
import FirstPrinciples from "./pages/FirstPrinciples"
import MentalModels from "./pages/MentalModels"
import PersonalSolver from "./pages/PersonalSolver"
import DecisionJournal from "./pages/DecisionJournal"
import KnowledgeGraph from "./pages/KnowledgeGraph"
import { ThinkShiftExtras } from "./components/extras"

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar />
      <Hero />
      <WhatIsTs />
      <Header title="SELECT THE THINKING & DECISION ENGINES" />
      <Cards />
      <Header title="SEE WHAT OTHERS HAVE ASKED & ANALYZED" />
      <SocialMedia />
      <Header title="HOW THE WORLD IS THINKING RIGHT NOW" />
      <ThinkShiftExtras />
      <Ending />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/developed-thinking" element={<DevelopedThinking />} />
      <Route path="/adapt-city" element={<AdaptCity />} />
      <Route path="/simulator" element={<Simulator />} />
      <Route path="/battle-arena" element={<BattleArena />} />
      <Route path="/first-principles" element={<FirstPrinciples />} />
      <Route path="/mental-models" element={<MentalModels />} />
      <Route path="/personal-solver" element={<PersonalSolver />} />
      <Route path="/decision-journal" element={<DecisionJournal />} />
      <Route path="/knowledge-graph" element={<KnowledgeGraph />} />
    </Routes>
  )
}
