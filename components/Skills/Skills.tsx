import type { ReactNode } from "react";
import {
  FiActivity,
  FiCode,
  FiShield,
} from "react-icons/fi";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";

type SkillCategory = {
  title: string;
  tag: string;
  icon: ReactNode;
  skills: string[];
  tools: string[];
  wide?: boolean;
};

const skillCategories: SkillCategory[] = [
  {
    title: "Cybersecurity & DevSecOps",
    tag: "Security",
    icon: <FiShield className="w-4 h-4" />,
    skills: [
      "Web security & OWASP Top 10",
      "Secure code review (Semgrep, OSV)",
      "Authentication & access control",
      "Vulnerability analysis & threat modeling",
    ],
    tools: ["Semgrep", "OSV", "OWASP Top 10", "Kali Linux"],
  },
  {
    title: "Machine Learning",
    tag: "AI / ML",
    icon: <FiActivity className="w-4 h-4" />,
    skills: [
      "Classification models (XGBoost, Scikit-learn)",
      "Healthcare prediction systems",
      "Feature engineering & model evaluation",
    ],
    tools: ["XGBoost", "Scikit-learn", "Pandas"],
  },
  {
    title: "Full-Stack Engineering",
    tag: "Engineering",
    icon: <FiCode className="w-4 h-4" />,
    skills: [
      "Next.js, React, TypeScript",
      "PostgreSQL, Prisma, Redis",
      "Python for ML & backend",
      "Docker, CI/CD pipelines",
    ],
    tools: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Docker", "Python"],
    wide: true,
  },
];

function Skills() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="skills"
      className="w-full scroll-mt-24 border-t border-minimal-border/70 bg-minimal-tint/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={elementRef}
          className={`fade-in ${isVisible ? "visible" : ""}`}
        >
          <SectionHeader
            index="02"
            label="Expertise"
            title="Areas of focus & stack"
            description="Disciplines and technologies I'm actively building with as I deepen my cybersecurity and software engineering foundation."
          />

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-5 stagger-children ${
              isVisible ? "visible" : ""
            }`}
          >
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className={`skill-card p-6 rounded-2xl bg-minimal-surface border border-minimal-border shadow-card hover:border-minimal-border-hover hover:shadow-card-hover transition-all duration-200 flex flex-col ${
                  category.wide ? "sm:col-span-2" : ""
                }`}
              >
                {/* Card top */}
                <div className="flex items-center justify-between mb-4">
                  <div className="skill-card__icon w-9 h-9 rounded-xl bg-minimal-accent-light border border-minimal-accent-soft/70 text-minimal-accent-ink flex items-center justify-center">
                    {category.icon}
                  </div>
                  <span className="text-[11px] font-mono text-minimal-text-muted uppercase tracking-wider">
                    {category.tag}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-minimal-text mb-3.5">
                  {category.title}
                </h3>

                <ul
                  className={`mb-5 flex-grow stagger-children ${
                    isVisible ? "visible" : ""
                  } ${
                    category.wide
                      ? "grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5"
                      : "space-y-2.5"
                  }`}
                >
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm text-minimal-text-secondary leading-relaxed"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-minimal-accent/60 mt-2 shrink-0"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

                {/* Key tools */}
                <div
                  className={`pt-4 border-t border-minimal-border/70 flex flex-wrap gap-1.5 stagger-children ${
                    isVisible ? "visible" : ""
                  }`}
                >
                  {category.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-2.5 py-0.5 rounded-full bg-minimal-accent-light text-minimal-accent-ink border border-minimal-accent-soft/60 dark:bg-minimal-tint dark:text-minimal-text-secondary dark:border-minimal-border"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
