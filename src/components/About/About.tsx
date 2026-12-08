import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";

const profileHighlights = [
  { label: "Education", value: "BSc Computer Science, University of Kelaniya" },
  { label: "Internship", value: "Software Engineer Intern @ FCT Technologies", dot: true },
  { label: "Focus", value: "Cybersecurity & Secure Software Development" },
  { label: "Research", value: "ICATC 2026 Paper · Best Presenter FCTSRS 2026" },
  { label: "Status", value: "Open to Opportunities", dot: true },
];

function About() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      className="w-full py-24 scroll-mt-16 bg-white border-t border-minimal-border/70"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div
          ref={elementRef}
          className={`fade-in ${isVisible ? "visible" : ""}`}
        >
          <SectionHeader index="01" label="About" title="A bit about me" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            {/* Narrative */}
            <div className="md:col-span-7 space-y-5 text-[15px] sm:text-base text-minimal-text-secondary leading-[1.75]">
              <p>
                I'm a computer science undergraduate focused on{" "}
                <span className="text-minimal-text font-medium underline decoration-minimal-accent-soft decoration-2 underline-offset-4">
                  cybersecurity
                </span>{" "}
                and{" "}
                <span className="text-minimal-text font-medium underline decoration-minimal-accent-soft decoration-2 underline-offset-4">
                  ethical hacking
                </span>
                . I enjoy understanding how systems work, how they break, and how
                to harden them from the ground up.
              </p>
              <p>
                I build hands-on projects spanning{" "}
                <span className="text-minimal-text font-medium">web security</span>,{" "}
                <span className="text-minimal-text font-medium">password risk analysis</span>,
                and{" "}
                <span className="text-minimal-text font-medium">defensive techniques</span> —
                preferring practical experimentation over passive theory.
              </p>
              <p>
                My goal is straightforward: grow into a well-rounded security
                professional who designs and defends reliable software.
              </p>
            </div>

            {/* Structured snapshot card */}
            <div className="md:col-span-5 rounded-2xl bg-minimal-bg border border-minimal-border divide-y divide-minimal-border shadow-card">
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
