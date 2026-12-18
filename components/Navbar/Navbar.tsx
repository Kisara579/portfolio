import { useEffect, useRef, useState } from "react";
import { FiDownload, FiGithub, FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { useTheme } from "../../hooks/useTheme";

const navItems = [
  { index: "00", label: "Home", id: "home" },
  { index: "01", label: "About", id: "about" },
  { index: "02", label: "Expertise", id: "skills" },
  { index: "03", label: "Projects", id: "projects" },
  { index: "04", label: "Research & Achievements", id: "research-achievements" },
  { index: "05", label: "Certifications", id: "certifications" },
  { index: "06", label: "Experience", id: "experience" },
  { index: "07", label: "Volunteering & Leadership", id: "volunteering" },
  { index: "08", label: "Contact", id: "contact" },
];

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.location.pathname !== "/") return;

      // Highlight Contact when scrolled to the bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActive("contact");
        return;
      }

      const scrollPos = window.scrollY + 120;
      for (const { id } of navItems) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (
          scrollPos >= element.offsetTop &&
          scrollPos < element.offsetTop + element.offsetHeight
        ) {
          setActive(id);
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const menuTrigger = menuTriggerRef.current;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (e.key !== "Tab" || !mobileMenuRef.current) return;

      const focusable = Array.from(
        mobileMenuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("disabled"));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      mobileMenuRef.current?.querySelector<HTMLElement>("[data-menu-first]")?.focus();
    });

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.requestAnimationFrame(() => menuTrigger?.focus());
    };
  }, [menuOpen]);

  return (
    <header className="w-full fixed top-0 left-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      {/* Mobile menu overlay */}
      <div
        className={`mobile-menu-overlay fixed inset-0 z-40 2xl:hidden ${
          menuOpen ? "is-open" : ""
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        onClick={() => setMenuOpen(false)}
      >
        <div
          ref={mobileMenuRef}
          role="dialog"
          aria-modal={menuOpen || undefined}
          aria-label="Mobile navigation"
          id="mobile-navigation"
          className="mobile-menu-panel mt-20 mx-auto w-[calc(100%-32px)] max-w-sm rounded-2xl bg-minimal-surface border border-minimal-border p-2 shadow-nav"
          onClick={(e) => e.stopPropagation()}
        >
          {navItems.map(({ index, label, id }, itemIndex) => (
            <a
              key={id}
              href={`/#${id}`}
              onClick={() => setMenuOpen(false)}
              data-menu-first={itemIndex === 0 ? "" : undefined}
              aria-current={active === id ? "location" : undefined}
              className={`mobile-nav-link flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors duration-200 ${
                active === id
                  ? "bg-minimal-accent-light text-minimal-accent-ink font-medium"
                  : "text-minimal-text-secondary hover:bg-minimal-accent-light/60 hover:text-minimal-text"
              }`}
            >
              <span className="font-mono text-xs tabular-nums">{index}</span>
              <span>{label}</span>
            </a>
          ))}
          <a
            href="/Kisara_Beddawala_CV.pdf"
            download="Kisara_Beddawala_CV.pdf"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-minimal-accent text-[#141414] text-sm font-semibold"
          >
            <FiDownload className="w-4 h-4" />
            Download CV
          </a>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        aria-label="Primary navigation"
        className={`relative z-50 max-w-[1400px] mx-auto px-5 py-2.5 flex justify-between items-center rounded-full transition-all duration-300 pointer-events-auto ${
          scrolled
            ? "bg-minimal-surface/85 backdrop-blur-md border border-minimal-border shadow-nav"
            : "bg-transparent border border-transparent"
        }`}
      >
        {/* Logo */}
        <a
          href="/#home"
          onClick={() => setMenuOpen(false)}
          className="font-display text-base font-semibold text-minimal-text tracking-[-0.02em] hover:opacity-80 transition-opacity duration-200"
        >
          kisara<span className="text-minimal-accent-ink">.</span>
        </a>

        {/* Mobile controls */}
        <div className="2xl:hidden flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="text-minimal-text-secondary hover:text-minimal-accent-ink p-2 rounded-full hover:bg-minimal-accent-light transition-colors duration-200"
          >
            <FiSun className="w-4 h-4 hidden dark:block transition-transform duration-300 hover:rotate-45" aria-hidden="true" />
            <FiMoon className="w-4 h-4 block dark:hidden transition-transform duration-300 hover:-rotate-12" aria-hidden="true" />
          </button>
          <button
            ref={menuTriggerRef}
            type="button"
            className="text-minimal-text p-2 rounded-full hover:bg-minimal-accent-light transition-colors duration-200"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>

        {/* Desktop nav */}
        <div className="hidden 2xl:flex items-center gap-1">
          <ul className="flex items-center gap-1">
            {navItems.map(({ index, label, id }) => (
              <li key={id}>
                <a
                  href={`/#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={`nav-link inline-flex items-center gap-1 px-2 py-1.5 rounded-full text-xs transition-colors duration-200 ${
                    active === id
                      ? "text-minimal-accent-ink bg-minimal-accent-light font-medium"
                      : "text-minimal-text-secondary hover:text-minimal-text hover:bg-minimal-accent-light/50"
                  }`}
                >
                  <span className="font-mono text-[9px] tabular-nums">{index}</span>
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>

          <span className="h-4 w-px bg-minimal-border mx-2" aria-hidden="true" />

          <a
            href="/Kisara_Beddawala_CV.pdf"
            download="Kisara_Beddawala_CV.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 mr-1 rounded-full text-sm font-medium text-minimal-text border border-minimal-border hover:border-minimal-accent-soft hover:bg-minimal-accent-light/60 transition-colors duration-200"
          >
            <FiDownload className="w-3.5 h-3.5" />
            <span>CV</span>
          </a>

          <a
            href="https://github.com/kisara579"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2 rounded-full text-minimal-text-secondary hover:text-minimal-accent-ink hover:bg-minimal-accent-light/60 transition-colors duration-200"
          >
            <FiGithub className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded-full text-minimal-text-secondary hover:text-minimal-accent-ink hover:bg-minimal-accent-light/60 transition-colors duration-200"
          >
            <FiSun className="w-4 h-4 hidden dark:block transition-transform duration-300 hover:rotate-45" aria-hidden="true" />
            <FiMoon className="w-4 h-4 block dark:hidden transition-transform duration-300 hover:-rotate-12" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
