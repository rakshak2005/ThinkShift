import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Hero from "./components/Hero";
import WhatIsTS from "./components/whatists";
import Cards from "./components/cards";
import Header from "./components/SectionHeader";
import SocialMedia from "./components/socialmedia";
import Ending from "./components/Ending";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Hero />
    <WhatIsTS />
    <Header title="SELECT THE FEATURES ACORDING TO THE MINDSET'S SOLUTION " />
    <Cards />
    <Header title="SEE WHAT OTHERS HAVE ASKED (SOCIAL MEDIA)" />
    <SocialMedia />
    <Header title="LIVE THINKSTREAM" />
    <Header title="HOW WORLD IS THINKING RIGHT NOW" />
    <Ending />
  </StrictMode>
);