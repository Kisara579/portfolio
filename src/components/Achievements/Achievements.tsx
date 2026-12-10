import { FiArrowUpRight } from "react-icons/fi";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";

const learning = [
  "Oracle Java Foundations",
  "Cisco Linux courses",
  "Cisco Introduction courses",
  "TryHackMe Pre Security",
  "Docker workshop",
  "Cloud Builder",
];

function Achievements() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="achievements"
      className="w-full scroll-mt-24 border-t border-minimal-border/70 bg-minimal-tint/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div ref={elementRef} className={`fade-in ${isVisible ? "visible" : ""}`}>
          <SectionHeader
            index="06"
            label="Achievements"
            title="Recognition and continued learning"
          />

          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-minimal-accent-ink">
                Research recognition
              </h3>
              <ul className="mt-5 divide-y divide-minimal-border border-y border-minimal-border">
                <li className="py-5">
                  <p className="font-display text-lg font-semibold">
                    Accepted research paper
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-minimal-text-secondary">
                    ICATC 2026, Paper 211 — Feature Reduction for Machine Learning
                    Classification of Low Birth Weight.
                  </p>
                </li>
                <li className="py-5">
                  <p className="font-display text-lg font-semibold">Best Presenter</p>
                  <p className="mt-1 text-sm text-minimal-text-secondary">
                    FCTSRS 2026, Session 05 — preterm delivery research.
                  </p>
                </li>
              </ul>
              <a
                href="https://github.com/Kisara579/AI_based_Birth_Cohort_Study"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-minimal-accent-ink hover:text-minimal-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-minimal-accent"
              >
                Research repository
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-minimal-accent-ink">
                Technical learning
              </h3>
              <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
                {learning.map((item) => (
                  <li
                    key={item}
                    className="border-b border-minimal-border py-3 text-sm text-minimal-text-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-minimal-text-muted">
                Exact certificate titles and dates are not shown where they have
                not been verified.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
