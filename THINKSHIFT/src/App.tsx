import { Routes, Route } from "react-router-dom"
import Hero from "./components/Hero"
import WhatIsTs from "./components/whatists"
import Cards from "./components/cards"
import Header from "./components/SectionHeader"
import SocialMedia from "./components/socialmedia"
import Ending from "./components/Ending"
import DevelopedThinking from "./pages/DevelopedThinking"
import { ThinkShiftExtras } from "./components/extras"


function Home() {
  return (
    <>
      <Hero />
      <WhatIsTs />
      <Header title="SELECT THE FEATURES ACCORDING TO THE MINDSET'S SOLUTION" />
      <Cards />
      <Header title="SEE WHAT OTHERS HAVE ASKED (SOCIAL MEDIA)" />
      <SocialMedia />
      <Header title="LIVE THINKSTREAM" />
      <Header title="HOW WORLD IS THINKING RIGHT NOW" />
      <ThinkShiftExtras />
      <Ending />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/developed-thinking"
        element={<DevelopedThinking />}
      />
    </Routes>
  )
}
