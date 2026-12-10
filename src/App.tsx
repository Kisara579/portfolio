import { FiArrowUp } from "react-icons/fi";
import Hero from "./components/Hero/Hero.tsx";
import About from "./components/About/About.tsx";
import Skills from "./components/Skills/Skills.tsx";
import Projects from "./components/Projects/Projects.tsx";
import Contact from "./components/Contact/Contact.tsx";
import Navbar from "./components/Navbar/Navbar.tsx";
import Research from "./components/Research/Research.tsx";
import Experience from "./components/Experience/Experience.tsx";
import Certifications from "./components/Certifications/Certifications.tsx";
import Volunteering from "./components/Volunteering/Volunteering.tsx";
import ProjectDetailPage from "./components/Projects/ProjectDetailPage.tsx";

const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

function App() {
  if (currentPath.startsWith("/projects/")) {
    const projectSlug = currentPath.slice("/projects/".length);
    return <ProjectDetailPage slug={projectSlug} />;
  }

  return (
    <div className="min-h-screen bg-minimal-bg text-minimal-text">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded bg-white px-4 py-2 text-minimal-text focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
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
      <footer className="border-t border-minimal-border bg-minimal-bg">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-minimal-text-muted sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Kisara Beddawala. All rights reserved.</p>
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
