"use client";

import { FiArrowUp } from "react-icons/fi";
import Hero from "./Hero/Hero";
import About from "./About/About";
import Skills from "./Skills/Skills";
import Projects from "./Projects/Projects";
import Contact from "./Contact/Contact";
import Navbar from "./Navbar/Navbar";
import Research from "./Research/Research";
import Experience from "./Experience/Experience";
import Certifications from "./Certifications/Certifications";
import Volunteering from "./Volunteering/Volunteering";

function App() {
  return (
    <div className="relative min-h-screen bg-minimal-bg text-minimal-text">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded bg-minimal-surface px-4 py-2 text-minimal-text focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Certifications />
        <Experience />
        <Volunteering />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-minimal-border bg-minimal-bg">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-minimal-text-muted sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} Kisara Beddawala. All rights reserved.
          </p>
          <a
            href="/#home"
            className="inline-flex items-center gap-1.5 text-minimal-text-secondary hover:text-minimal-accent-ink transition-colors duration-200"
          >
            <span>Back to top</span>
            <FiArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
