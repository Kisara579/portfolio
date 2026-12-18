import ProjectCard from "./ProjectCard";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";
import { projects } from "../../data/projects";

function Projects() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="projects"
      className="w-full scroll-mt-24 border-t border-minimal-border/70 bg-minimal-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={elementRef}
          className={`fade-in ${isVisible ? "visible" : ""}`}
        >
          <SectionHeader
            index="03"
            label="Projects"
            title="Selected work"
            description="Selected work across software engineering, security, machine learning and networking."
          />

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-5 stagger-children ${
              isVisible ? "visible" : ""
            }`}
          >
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
