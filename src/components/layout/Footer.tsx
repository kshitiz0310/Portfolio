import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/config/site.config";

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative border-t" style={{ borderColor: "rgba(201,168,76,0.12)" }}>
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:items-start">
          <div>
            <div className="font-display text-2xl text-primary">{site.initials}</div>
            <p className="mt-3 max-w-xs font-sans text-sm text-text-secondary">
              {site.name} — {site.shortTitle}, based in {site.location}.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-6 md:justify-center">
            {site.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="font-sans text-[13px] uppercase text-text-muted transition-colors duration-300 hover:text-primary"
                  style={{ letterSpacing: "0.18em" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5 md:justify-end">
            <a
              aria-label="GitHub"
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              className="text-text-muted transition-colors duration-300 hover:text-primary"
            >
              <Github size={18} />
            </a>
            <a
              aria-label="LinkedIn"
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-text-muted transition-colors duration-300 hover:text-primary"
            >
              <Linkedin size={18} />
            </a>
            <a
              aria-label="Email"
              href={`mailto:${site.email}`}
              className="text-text-muted transition-colors duration-300 hover:text-primary"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div
          className="mt-14 flex flex-col items-start justify-between gap-3 border-t pt-6 sm:flex-row sm:items-center"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <span className="font-mono text-[11px] text-text-muted">© 2025 {site.name}</span>
          <span className="font-mono text-[11px] text-text-muted">
            Designed & developed with care.
          </span>
        </div>
      </div>

      <AnimatePresence>
        {showTop && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group fixed bottom-8 right-8 z-30 font-sans text-[13px] text-primary"
            style={{ letterSpacing: "0.05em" }}
          >
            Back to top{" "}
            <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5">
              ↑
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
