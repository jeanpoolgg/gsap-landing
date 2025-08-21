import NavBar from "./components/NavBar"
import Hero from "./components/Hero"
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const App = () => {
  return (
    <main>
      <NavBar/>
      <Hero/>
      <div className="h-dvh bg-black" ></div>
    </main>
  )
}

export default App