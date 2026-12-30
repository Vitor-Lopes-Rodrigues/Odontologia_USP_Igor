import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Treatments from "./components/sections/Treatments";
import Differentials from "./components/sections/Differentials";
import PatientJourney from "./components/sections/PatientJourney";
import Contact from "./components/sections/Contact";

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    AOS.init({
      duration: 800,
      once: true,
      disable: prefersReducedMotion,
    });
  }, []);

  return (
    <div>
      <a href="#main" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Treatments />
        <Differentials />
        <PatientJourney />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
