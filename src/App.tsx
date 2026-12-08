import { FiArrowUp } from "react-icons/fi";
import Hero from "./components/Hero/Hero.tsx";
import About from "./components/About/About.tsx";
import Skills from "./components/Skills/Skills.tsx";
import Projects from "./components/Projects/Projects.tsx";
import Contact from "./components/Contact/Contact.tsx";
import Navbar from "./components/Navbar/Navbar.tsx";

function App() {
  return (
    <div className="min-h-screen bg-minimal-bg text-minimal-text">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="border-t border-minimal-border bg-minimal-bg">
        <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-minimal-text-muted">
          <p>© {new Date().getFullYear()} Kisara Beddawala. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-minimal-text-secondary hover:text-minimal-accent transition-colors duration-200"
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
