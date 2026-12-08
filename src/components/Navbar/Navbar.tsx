import { useEffect, useState } from "react";
import { FiGithub, FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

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

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="w-full fixed top-0 left-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 sm:hidden bg-minimal-text/10 backdrop-blur-sm pointer-events-auto"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="mt-20 mx-auto w-[calc(100%-32px)] max-w-sm rounded-2xl bg-white border border-minimal-border p-2 shadow-nav"
            onClick={(e) => e.stopPropagation()}
          >
            {navItems.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm transition-colors duration-200 ${
                  active === id
                    ? "bg-minimal-accent-light text-minimal-accent font-medium"
                    : "text-minimal-text-secondary hover:bg-minimal-accent-light/60 hover:text-minimal-text"
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Main navbar */}
      <nav
        aria-label="Primary navigation"
        className={`relative z-50 max-w-4xl mx-auto px-5 py-2.5 flex justify-between items-center rounded-full transition-all duration-300 pointer-events-auto ${
          scrolled
            ? "bg-white/85 backdrop-blur-md border border-minimal-border shadow-nav"
            : "bg-transparent border border-transparent"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="text-base font-semibold text-minimal-text tracking-tight hover:opacity-80 transition-opacity duration-200"
        >
          kisara<span className="text-minimal-accent">.</span>
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          className="sm:hidden text-minimal-text p-2 rounded-full hover:bg-minimal-accent-light transition-colors duration-200"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-1">
          <ul className="flex items-center gap-1">
            {navItems.map(({ label, id }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`px-3.5 py-1.5 rounded-full text-sm transition-colors duration-200 ${
                    active === id
                      ? "text-minimal-accent bg-minimal-accent-light font-medium"
                      : "text-minimal-text-secondary hover:text-minimal-text hover:bg-minimal-accent-light/50"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <span className="h-4 w-px bg-minimal-border mx-2" aria-hidden="true" />

          <a
            href="https://github.com/kisara579"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2 rounded-full text-minimal-text-secondary hover:text-minimal-accent hover:bg-minimal-accent-light/60 transition-colors duration-200"
          >
            <FiGithub className="w-4 h-4" />
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
