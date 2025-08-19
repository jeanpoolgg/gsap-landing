import NavBar from "./components/NavBar"
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const App = () => {
  return (
    <main>
      <NavBar/>
    </main>
  )
}

export default App