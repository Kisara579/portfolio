import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";

const profileHighlights = [
  { label: "Education", value: "BSc (Hons) Computer Science · University of Kelaniya" },
  { label: "Academic period", value: "2024–present · Expected graduation 2028" },
  { label: "Internship", value: "Software Engineer Intern @ FCT Technologies", dot: true },
  { label: "Pathway", value: "Cybersecurity" },
  // { label: "Research", value: "ICATC 2026 Paper · Best Presenter FCTSRS 2026" },
];

function About() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      className="w-full scroll-mt-24 border-t border-minimal-border/70 bg-minimal-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={elementRef}
          className={`fade-in ${isVisible ? "visible" : ""}`}
        >
          <SectionHeader index="01" label="About" title="A bit about me" />

          <div
            className={`grid grid-cols-1 md:grid-cols-12 gap-10 items-start stagger-children ${
              isVisible ? "visible" : ""
            }`}
          >
            {/* Narrative */}
            <div className="md:col-span-7 space-y-5 text-[15px] sm:text-base text-minimal-text-secondary leading-[1.75]">
              <p>
                I'm a Computer Science undergraduate at the University of Kelaniya,
                interested in building reliable software and exploring{" "}
                <span className="text-minimal-text font-medium underline decoration-minimal-accent-soft decoration-2 underline-offset-4">
                  cybersecurity
                </span>{" "}
                and artificial intelligence.
              </p>
              <p>
                I enjoy working on practical projects, understanding technical
                challenges and developing my engineering skills through research
                and hands-on implementation.
              </p>
              <p>
                My current academic pathway is Cybersecurity, with broader interests
                across software engineering and intelligent systems.
              </p>
            </div>

            {/* Structured snapshot card */}
            <div
              className={`md:col-span-5 rounded-2xl bg-minimal-bg border border-minimal-border divide-y divide-minimal-border shadow-card stagger-children ${
                isVisible ? "visible" : ""
              }`}
            >
              {profileHighlights.map((item) => (
                <div
                  key={item.label}
                  className="px-5 py-3.5 flex flex-col gap-0.5"
                >
                  <span className="text-[11px] font-mono text-minimal-text-muted uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-minimal-text flex items-center gap-2">
                    {item.dot && (
                      <span className="w-1.5 h-1.5 rounded-full bg-minimal-accent shrink-0" />
                    )}
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
