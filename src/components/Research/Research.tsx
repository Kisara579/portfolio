import { FiArrowUpRight } from "react-icons/fi";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";

function Research() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="research"
      className="w-full scroll-mt-24 border-t border-minimal-border/70 bg-minimal-bg py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div ref={elementRef} className={`fade-in ${isVisible ? "visible" : ""}`}>
          <SectionHeader
            index="04"
            label="Research"
            title="Research with practical questions"
            description="A research contribution on feature reduction for low birth weight classification, alongside broader birth cohort study work."
          />

          <article className="grid gap-8 border-y border-minimal-border py-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-minimal-accent-ink">
                ICATC 2026 <span className="px-2 text-minimal-border">/</span> Paper 211
              </p>
              <h3 className="mt-4 max-w-3xl font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                Feature Reduction for Machine Learning Classification of Low Birth Weight
              </h3>
              <p className="mt-4 max-w-2xl leading-relaxed text-minimal-text-secondary">
                Research on applying feature reduction to machine-learning
                classification for low birth weight. This portfolio lists the
                contribution without adding unverified methodology or results.
              </p>
              <p className="mt-5 text-sm text-minimal-text-muted">
                Kisara Beddawala, Rasika Rajapaksha and Nipuni Duminda
              </p>
            </div>
            <div className="flex flex-col justify-between gap-6 md:col-span-4">
              <div className="border-l-2 border-minimal-accent pl-4">
                <p className="font-mono text-xs uppercase tracking-wider text-minimal-text-muted">
                  Related study
                </p>
                <p className="mt-2 text-sm leading-relaxed text-minimal-text-secondary">
                  Birth cohort research also includes preterm delivery prediction,
                  data analysis and model evaluation.
                </p>
              </div>
              <a
                href="https://github.com/Kisara579/AI_based_Birth_Cohort_Study"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-minimal-accent-ink hover:text-minimal-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-minimal-accent"
              >
                View study repository
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Research;
