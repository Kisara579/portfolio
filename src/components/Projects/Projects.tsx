import ProjectCard, { type ProjectCardProps } from "./ProjectCard";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";

const projects: ProjectCardProps[] = [
  {
    index: "01",
    category: "Security Platform",
    title: "SecureReview AI",
    description: "AI-powered automated secure code review platform. GitHub/GitLab integration, async scanning with Semgrep & OSV.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Docker"],
    githubUrl: "https://github.com/kisara579/secure-review-ai",
    status: "In Progress",
    featured: true,
  },
  {
    index: "02",
    category: "Security Tool",
    title: "Smart Password Analyzer",
    description: "Analyzes password strength and highlights security risks using entropy checks and pattern-detection algorithms.",
    techStack: ["React", "TypeScript", "Tailwind", "Cybersecurity"],
    githubUrl: "https://github.com/kisara579/smart-password-risk-analyzer",
    status: "Completed",
    featured: true,
  },
  {
    index: "03",
    category: "Machine Learning",
    title: "AI Birth Complication Prediction System",
    description: "Machine learning system for predicting maternal health complications using classification models and evaluation metrics.",
    techStack: ["Python", "XGBoost", "Pandas", "Scikit-learn"],
    githubUrl: "https://github.com/Kisara579/AI_based_Birth_Cohort_Study",
    status: "Completed",
  },
  {
    index: "04",
    category: "Network Programming",
    title: "Real-Time TCP/UDP Chat Application",
    description: "Multi-client chat with TCP/UDP, multithreading, broadcast messaging. CustomTkinter GUI.",
    techStack: ["Python", "Socket Programming", "CustomTkinter"],
    githubUrl: "https://github.com/kisara579/tcp-udp-chat",
    status: "Completed",
  },
  {
    index: "05",
    category: "Mobile App",
    title: "Smart Notes App",
    description: "A productivity notes application with persistent local storage and a clean interface for managing personal notes.",
    techStack: ["Flutter", "Dart", "Local Storage", "UI/UX"],
    githubUrl: "https://github.com/Kisara579/secure_notes_app",
    status: "Completed",
  },
];

function Projects() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="projects"
      className="w-full scroll-mt-16 py-24 bg-white border-t border-minimal-border/70"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div
          ref={elementRef}
          className={`fade-in ${isVisible ? "visible" : ""}`}
        >
          <SectionHeader
            index="03"
            label="Projects"
            title="Selected work"
            description="Practical builds across security tooling, machine learning, and application development."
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
