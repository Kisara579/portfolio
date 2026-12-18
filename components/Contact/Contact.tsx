import { type FormEvent, useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight, FiCheck, FiCopy, FiMail } from "react-icons/fi";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import SectionHeader from "../SectionHeader";

const EMAIL = "kisarabeddawala@gmail.com";
const FORMSPREE_ENDPOINT = process.env.FORMSPREE_ENDPOINT;

const socialLinks = [
  {
    href: "https://github.com/kisara579",
    icon: <FaGithub className="text-base" />,
    label: "GitHub",
    handle: "@kisara579",
  },
  {
    href: "https://www.linkedin.com/in/kisara-beddawala-809980330",
    icon: <FaLinkedin className="text-base" />,
    label: "LinkedIn",
    handle: "Kisara Beddawala",
  },
];

function Contact() {
  const { elementRef, isVisible } = useScrollAnimation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!FORMSPREE_ENDPOINT) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="w-full scroll-mt-24 border-t border-minimal-border/70 bg-minimal-tint/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          ref={elementRef}
          className={`fade-in ${isVisible ? "visible" : ""}`}
        >
          <SectionHeader
            index="08"
            label="Contact"
            title="Have an interesting problem to solve?"
            description="Reach out directly or send a quick note about software, security, or research."
          />

          <div
            className={`grid grid-cols-1 md:grid-cols-12 gap-6 items-start stagger-children ${
              isVisible ? "visible" : ""
            }`}
          >
            {/* Direct channels */}
            <div
              className={`md:col-span-5 space-y-3 stagger-children ${
                isVisible ? "visible" : ""
              }`}
            >
              {/* Email card with copy */}
              <div className="p-4 rounded-2xl bg-minimal-surface border border-minimal-border shadow-card flex items-center justify-between gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-minimal-accent-light border border-minimal-accent-soft/70 text-minimal-accent-ink flex items-center justify-center shrink-0">
                    <FiMail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-minimal-text-muted uppercase tracking-wider">
                      Email
                    </div>
                    <div className="text-sm font-medium text-minimal-text group-hover:text-minimal-accent-ink transition-colors truncate">
                      {EMAIL}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  aria-live="polite"
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-minimal-text-secondary hover:text-minimal-accent-ink hover:bg-minimal-accent-light border border-minimal-border transition-colors duration-200 inline-flex items-center gap-1 shrink-0"
                >
                  {copied ? (
                    <>
                      <FiCheck className="w-3.5 h-3.5 text-minimal-accent-ink" />
                      <span className="text-minimal-accent-ink">Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social links */}
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-minimal-surface border border-minimal-border shadow-card hover:border-minimal-border-hover hover:shadow-card-hover transition-all duration-200 flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-minimal-accent-light border border-minimal-accent-soft/70 text-minimal-accent-ink flex items-center justify-center shrink-0">
                      {social.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono text-minimal-text-muted uppercase tracking-wider">
                        {social.label}
                      </div>
                      <div className="text-sm font-medium text-minimal-text group-hover:text-minimal-accent-ink transition-colors truncate">
                        {social.handle}
                      </div>
                    </div>
                  </div>
                  <FiArrowUpRight className="w-4 h-4 text-minimal-text-muted group-hover:text-minimal-accent-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0" />
                </a>
              ))}
              <p className="px-1 pt-2 text-sm text-minimal-text-muted">
                Based in Sri Lanka
              </p>
            </div>

            {/* Contact form */}
            <div className="md:col-span-7 p-6 sm:p-7 rounded-2xl bg-minimal-surface border border-minimal-border shadow-card">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-mono text-minimal-text-muted uppercase tracking-wider mb-2 block"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      disabled={status === "sending"}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (status !== "idle") setStatus("idle");
                      }}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-minimal-bg border border-minimal-border text-minimal-text text-sm placeholder:text-minimal-text-muted/70 focus:outline-none focus:bg-minimal-tint/40 focus:border-minimal-accent focus:ring-2 focus:ring-minimal-accent/15 transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-mono text-minimal-text-muted uppercase tracking-wider mb-2 block"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      disabled={status === "sending"}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status !== "idle") setStatus("idle");
                      }}
                      placeholder="your@email.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-minimal-bg border border-minimal-border text-minimal-text text-sm placeholder:text-minimal-text-muted/70 focus:outline-none focus:bg-minimal-tint/40 focus:border-minimal-accent focus:ring-2 focus:ring-minimal-accent/15 transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-mono text-minimal-text-muted uppercase tracking-wider mb-2 block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    disabled={status === "sending"}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (status !== "idle") setStatus("idle");
                    }}
                    placeholder="Tell me about your project or inquiry..."
                    rows={4}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-minimal-bg border border-minimal-border text-minimal-text text-sm placeholder:text-minimal-text-muted/70 focus:outline-none focus:bg-minimal-tint/40 focus:border-minimal-accent focus:ring-2 focus:ring-minimal-accent/15 transition-all duration-200 resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="px-6 py-2.5 rounded-full bg-minimal-accent text-[#141414] text-sm font-semibold hover:bg-minimal-accent-dark disabled:cursor-not-allowed disabled:opacity-70 transition-colors duration-200 self-start"
                  >
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </button>

                  {status === "success" && (
                    <p
                      role="status"
                      className="text-xs text-minimal-accent-ink flex items-center gap-1.5"
                    >
                      <FiCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Your message was sent. Thanks for reaching out!
                      </span>
                    </p>
                  )}
                  {status === "error" && (
                    <p role="alert" className="text-xs text-red-500">
                      {FORMSPREE_ENDPOINT
                        ? "Couldn't send your message. Please try again or email "
                        : "The contact form isn't configured yet. Please email "}
                      <a className="underline" href={`mailto:${EMAIL}`}>
                        {EMAIL}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
