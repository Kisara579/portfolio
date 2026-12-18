"use client";

import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { useTheme } from "../../hooks/useTheme";
import SpectralTilesBackground from "../SpectralTilesBackground";
import TextScatter from "../motion/TextScatter";

const quickLinks = [
  {
    href: "https://github.com/kisara579",
    icon: <FiGithub aria-hidden="true" className="h-4 w-4" />,
    label: "GitHub",
  },
  {
    href: "https://www.linkedin.com/in/kisara-beddawala-809980330",
    icon: <FiLinkedin aria-hidden="true" className="h-4 w-4" />,
    label: "LinkedIn",
  },
  {
    href: "mailto:kisarabeddawala@gmail.com",
    icon: <FiMail aria-hidden="true" className="h-4 w-4" />,
    label: "Email",
  },
];

type HeroProps = {
  enableTextScatter?: boolean;
};

function Hero({ enableTextScatter = false }: HeroProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      id="home"
      className="hero-section relative flex min-h-screen flex-col justify-center overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pt-32 lg:pb-20"
    >
      <SpectralTilesBackground
        color={isDark ? "#222730" : "#D6D1C6"}
        glowColor="#F06432"
        backgroundColor={isDark ? "#0A0A0A" : "#F7F6F2"}
        lightIntensity={isDark ? 1.05 : 1.15}
        edgeGlow={isDark ? 1.0 : 1.25}
        rim={isDark ? 1.0 : 1.2}
        fog={isDark ? 0.72 : 0.65}
        className="absolute inset-0 z-0 h-full w-full"
      />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="hero-copy lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-minimal-accent-ink">
            00 <span className="px-2 text-minimal-border">/</span> Computer Science
            Undergraduate
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.75rem,8vw,4rem)] font-bold leading-[1.05] tracking-[-0.04em] text-minimal-text">
            <span className="hero-title-line">
              <TextScatter
                text="Kisara"
                velocity={200}
                rotation={90}
                scale={1}
                returnAfter={1}
                duration={2}
                bounce={0.7}
                shadow={0.5}
                tint
                hoverScatter={enableTextScatter}
                clickBurst={enableTextScatter}
                interactive={enableTextScatter}
                colors={["#F06432", "#FF8A5C", "#D95324"]}
              />
            </span>
            <span className="hero-title-line">
              <TextScatter
                text="Beddawala"
                velocity={200}
                rotation={90}
                scale={1}
                returnAfter={1}
                duration={2}
                bounce={0.7}
                shadow={0.5}
                tint
                hoverScatter={enableTextScatter}
                clickBurst={enableTextScatter}
                interactive={enableTextScatter}
                colors={["#F06432", "#FF8A5C", "#D95324"]}
              />
            </span>
          </h1>

          <p className="mt-7 max-w-2xl font-display text-xl leading-snug tracking-[-0.025em] text-minimal-text sm:text-2xl">
            Engineering software. Exploring security. Building intelligent solutions.
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-minimal-text-secondary sm:text-lg">
            I&apos;m a Computer Science undergraduate at the University of Kelaniya,
            interested in building practical software, exploring cybersecurity and
            applying intelligent technologies to real-world problems.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-minimal-accent px-6 py-3 text-sm font-semibold text-[#141414] transition-all hover:bg-minimal-accent-dark motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-card"
            >
              Explore my work
              <FiArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-minimal-border bg-minimal-surface px-6 py-3 text-sm font-medium text-minimal-text transition-all hover:border-minimal-accent-soft hover:bg-minimal-accent-light/50 motion-safe:hover:-translate-y-0.5"
            >
              Contact me
            </a>
            <a
              href="/Kisara_Beddawala_CV.pdf"
              download="Kisara_Beddawala_CV.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-minimal-border bg-minimal-surface px-6 py-3 text-sm font-medium text-minimal-text transition-all hover:border-minimal-accent-soft hover:bg-minimal-accent-light/50 motion-safe:hover:-translate-y-0.5"
            >
              <FiDownload aria-hidden="true" className="h-4 w-4" />
              Download CV
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-2 text-sm text-minimal-text-secondary transition-colors hover:text-minimal-accent-ink"
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <figure className="hero-portrait relative mx-auto w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] lg:col-span-5 lg:ml-auto lg:max-w-[460px]">
          <span
            aria-hidden="true"
            className="hero-accent-mark absolute -right-2 top-7 z-10 h-16 w-1 bg-minimal-accent sm:-right-3 sm:h-20"
          />
          <div className="hero-photo-frame relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-minimal-border bg-minimal-tint">
            <img
              src="/images/portraits/kisara-beddawala.jpeg"
              srcSet="/images/portraits/hero-portrait-480.jpg 480w, /images/portraits/hero-portrait-768.jpg 768w, /images/portraits/hero-portrait-960.jpg 960w, /images/portraits/kisara-beddawala.jpeg 1856w"
              sizes="(min-width: 1024px) 460px, (min-width: 768px) 440px, (min-width: 640px) 400px, min(340px, calc(100vw - 2.5rem))"
              width={1856}
              height={2304}
              alt="Kisara Beddawala"
              className="hero-photo-image block h-full w-full object-cover object-[50%_20%]"
              decoding="async"
              fetchPriority="high"
            />
          </div>
          <figcaption className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-minimal-text-muted">
            {/* <span>Portrait</span>
            <span>Sri Lanka</span> */}
          </figcaption>
        </figure>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="relative z-10 mx-auto mt-8 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-minimal-text-muted transition-colors hover:text-minimal-accent-ink lg:absolute lg:bottom-7 lg:left-1/2 lg:-translate-x-1/2"
      >
        <span className="h-px w-8 bg-minimal-accent" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  );
}

export default Hero;
