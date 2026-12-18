import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";

const roles = [
  {
    period: "MAR 2026 — MAR 2027",
    organization: "FCT Technologies",
    role: "Software Engineer Intern",
    detail: "Project association: RGMS.",
  },
];

function Experience() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="experience"
      className="w-full scroll-mt-24 border-t border-minimal-border/70 bg-minimal-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div ref={elementRef} className={`fade-in ${isVisible ? "visible" : ""}`}>
          <SectionHeader
            index="06"
            label="Experience"
            title="Professional experience"
            description="A focused view of my professional role and its verified project association."
          />

          <ol
            className={`divide-y divide-minimal-border border-y border-minimal-border stagger-children ${
              isVisible ? "visible" : ""
            }`}
          >
            {roles.map((item) => (
              <li
                key={`${item.organization}-${item.role}`}
                className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
              >
                <p className="font-mono text-xs tracking-wide text-minimal-text-muted sm:col-span-3">
                  {item.period}
                </p>
                <div className="sm:col-span-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-minimal-text">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-minimal-accent-ink">{item.organization}</p>
                </div>
                <p className="text-sm leading-relaxed text-minimal-text-secondary sm:col-span-3">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Experience;
