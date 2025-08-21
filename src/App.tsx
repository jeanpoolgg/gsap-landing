import NavBar from "./components/NavBar"
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const App = () => {
  return (
    <main>
      <NavBar/>
    </main>
  )
}

export default App