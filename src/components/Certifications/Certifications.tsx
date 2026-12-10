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

function Certifications() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="certifications"
      className="w-full scroll-mt-24 border-t border-minimal-border/70 bg-minimal-tint/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div ref={elementRef} className={`fade-in ${isVisible ? "visible" : ""}`}>
          <SectionHeader
            index="05"
            label="Certifications"
            title="Technical learning"
            description="Selected learning credentials and workshops. Exact certificate titles and dates are shown only where verified."
          />

          <ul
            className={`grid gap-x-10 sm:grid-cols-2 stagger-children ${
              isVisible ? "visible" : ""
            }`}
          >
            {learning.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-4 border-b border-minimal-border py-5"
              >
                <span className="font-mono text-xs text-minimal-accent-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg font-medium text-minimal-text">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
