import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";

const contributions = [
  {
    event: "Developer Summit '26",
    organization: "FOSS UoK",
    role: "Logistics Team Lead",
  },
  {
    event: "CipherHunt '26",
    organization: "UOK ISACA",
    role: "Technical Team",
  },
  {
    event: "LAUNCH '26",
    organization: "LAUNCH '26",
    role: "Technical Committee",
  },
];

function Volunteering() {
  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section
      id="volunteering"
      className="w-full scroll-mt-24 border-t border-minimal-border/70 bg-minimal-bg py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div ref={elementRef} className={`fade-in ${isVisible ? "visible" : ""}`}>
          <SectionHeader
            index="07"
            label="Volunteering & Leadership"
            title="Contributing beyond coursework"
            description="Technical and organizational contributions to university events and communities."
          />

          <ol
            className={`divide-y divide-minimal-border border-y border-minimal-border stagger-children ${
              isVisible ? "visible" : ""
            }`}
          >
            {contributions.map((item, index) => (
              <li
                key={item.event}
                className="grid gap-3 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <p className="font-mono text-xs text-minimal-accent-ink sm:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="sm:col-span-5">
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {item.event}
                  </h3>
                  <p className="mt-1 text-sm text-minimal-text-muted">
                    {item.organization}
                  </p>
                </div>
                <p className="text-sm font-medium text-minimal-text-secondary sm:col-span-6 sm:text-right">
                  {item.role}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Volunteering;
