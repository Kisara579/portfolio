import { useEffect, useState } from "react";
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import UserImage from "../../assets/profile.jpg";

const roles = [
  "Ethical Hacker",
  "Penetration Tester",
  "Bug Hunter",
  "Security Researcher",
];

const quickLinks = [
  {
    href: "https://github.com/kisara579",
    icon: <FiGithub className="w-4 h-4" />,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/kisara-beddawala-809980330",
    icon: <FiLinkedin className="w-4 h-4" />,
    label: "LinkedIn",
  },
  {
    href: "mailto:kisarabeddawala@gmail.com",
    icon: <FiMail className="w-4 h-4" />,
    label: "Email",
  },
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  const currentRole = roles[roleIndex];
  const displayText = currentRole.slice(0, charIndex);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 75);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2200);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setCharIndex((prev) => prev - 1);
      }, 38);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 250);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, currentRole.length]);

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center items-center min-h-screen px-6 pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle ambient green wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(31, 122, 68, 0.06), transparent 75%)",
        }}
      />

      <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        {/* Profile image */}
        <div className="mb-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-white border border-minimal-accent-soft shadow-card">
            <img
              src={UserImage}
              alt="Kisara Beddawala"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* Availability pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-minimal-accent-light border border-minimal-accent-soft text-minimal-accent text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-minimal-accent" />
          <span>CS Undergraduate · Open to Opportunities</span>
        </div>

        {/* Name */}
        <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-semibold tracking-[-0.03em] text-minimal-text leading-[1.1]">
          Kisara Beddawala
        </h1>

        {/* Typewriter role */}
        <div className="mt-4 h-7 flex items-center justify-center font-mono text-base sm:text-lg text-minimal-accent">
          <span>{displayText}</span>
          <span
            aria-hidden="true"
            className="inline-block w-[1.5px] h-5 bg-minimal-accent ml-1 animate-[pulse_1.4s_ease-in-out_infinite]"
          />
        </div>

        {/* Concise bio */}
        <p className="text-sm sm:text-base text-minimal-text-secondary mt-4 max-w-lg leading-relaxed">
          Exploring web security, vulnerability analysis, and building cleaner,
          safer software systems.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-minimal-accent text-white text-sm font-medium hover:bg-minimal-accent-dark transition-colors duration-200 group"
          >
            <span>View Projects</span>
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-white border border-minimal-border text-minimal-text text-sm font-medium hover:border-minimal-border-hover hover:bg-minimal-accent-light/40 transition-colors duration-200"
          >
            Get in Touch
          </a>
          <a
            href="/Kisara_Beddawala_CV.pdf"
            download="Kisara_Beddawala_CV.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white border border-minimal-border text-minimal-text text-sm font-medium hover:border-minimal-border-hover hover:bg-minimal-accent-light/40 transition-colors duration-200"
          >
            <FiDownload className="w-4 h-4" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Quick social links */}
        <div className="mt-8 flex items-center gap-2">
          {quickLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              aria-label={link.label}
              className="p-2.5 rounded-full text-minimal-text-muted hover:text-minimal-accent hover:bg-minimal-accent-light transition-colors duration-200"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Quiet scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-minimal-text-muted hover:text-minimal-accent transition-colors duration-200"
      >
        <span className="text-[11px] font-mono uppercase tracking-[0.18em]">
          Scroll
        </span>
        <span className="w-px h-6 bg-gradient-to-b from-minimal-accent/50 to-transparent" />
      </a>
    </section>
  );
};

export default Hero;
