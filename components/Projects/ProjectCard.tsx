import { FaGithub } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

type ProjectCardProps = {
  index: string;
  category: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  slug?: string;
  status?: "Completed" | "In Progress";
  featured?: boolean;
};

export type { ProjectCardProps };

function ProjectCard({
  index,
  category,
  title,
  description,
  techStack,
  githubUrl,
  slug,
  status = "Completed",
  featured = false,
}: ProjectCardProps) {
  return (
    <article
      className={`project-card group p-6 sm:p-7 rounded-2xl bg-minimal-bg/70 border border-minimal-border shadow-card hover:bg-minimal-tint/50 hover:border-minimal-border-hover hover:shadow-card-hover motion-safe:hover:-translate-y-0.5 transition-all duration-200 flex flex-col ${
        featured ? "sm:col-span-2" : ""
      }`}
    >
      {/* Header metadata */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2 text-xs font-mono text-minimal-text-muted">
          <span className="tabular-nums text-minimal-accent-ink">{index}</span>
          <span>·</span>
          <span className="uppercase tracking-wider">{category}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-minimal-accent-light text-minimal-accent-ink border border-minimal-accent-soft/70">
          <span className="w-1.5 h-1.5 rounded-full bg-minimal-accent" />
          {status}
        </span>
      </div>

      {/* Main body */}
      <div
        className={
          featured
            ? "grid grid-cols-1 md:grid-cols-12 gap-6 items-end flex-grow"
            : "flex flex-col flex-grow"
        }
      >
        <div className={featured ? "md:col-span-8" : ""}>
          <h3 className="text-lg font-semibold text-minimal-text mb-2.5 group-hover:text-minimal-accent-ink transition-colors duration-200">
            {slug ? (
              <a href={`/projects/${slug}`} className="project-title-link">
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          <p className="text-sm text-minimal-text-secondary leading-relaxed">
            {description}
          </p>
        </div>

        {/* Tech stack */}
        <div
          className={
            featured
              ? "md:col-span-4 flex flex-wrap md:justify-end gap-1.5"
              : "mt-5 mb-5 flex flex-wrap gap-1.5"
          }
        >
          {techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-full bg-minimal-surface text-minimal-text-secondary border border-minimal-border"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Footer action */}
      <div className="mt-5 pt-4 border-t border-minimal-border/80 flex items-center justify-between">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-minimal-text-secondary hover:text-minimal-accent-ink transition-colors duration-200"
        >
          <FaGithub className="text-base" />
          <span>View Repository</span>
          <FiArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
        </a>
        {slug && (
          <a
            href={`/projects/${slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-minimal-accent-ink hover:text-minimal-accent-ink transition-colors duration-200"
          >
            <span>Case study</span>
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
