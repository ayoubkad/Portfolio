import { MotionConfig } from "framer-motion";
import About from "./components/About";
import ArchitecturalGrid from "./components/ArchitecturalGrid";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import ScrollToTop from "./components/ScrollToTop";
import TechStack from "./components/TechStack";
import { NAV_LINKS } from "./data/portfolioData";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-ink-primary">
        <ArchitecturalGrid />

        <div className="relative z-10">
          <Navbar links={NAV_LINKS} />
          <main>
            <Hero />
            <About />
            <Experience />
            <TechStack />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </div>

        <ScrollToTop />
      </div>
    </MotionConfig>
  );
}
