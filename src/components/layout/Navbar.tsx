import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/config/site.config";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(site.nav.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? "rgba(8,8,8,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.08)" : "1px solid transparent",
        }}
      >
        <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5 sm:px-10">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-display text-2xl text-primary transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(201,168,76,0.6)]"
            aria-label={`${site.name} — Home`}
          >
            {site.initials}
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {site.nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <button
                    onClick={() => handleNav(item.id)}
                    className="font-sans text-[13px] uppercase transition-colors duration-300"
                    style={{
                      letterSpacing: "0.18em",
                      color: isActive ? "var(--primary)" : "var(--text-muted)",
                    }}
                    onMouseOver={(e) => {
                      if (!isActive)
                        (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
                    }}
                    onMouseOut={(e) => {
                      if (!isActive)
                        (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                    }}
                  >
                    {item.label}
                  </button>
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      aria-hidden
                      className="absolute left-1/2 -bottom-3 h-1 w-1 -translate-x-1/2 rounded-full bg-primary"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <button
            onClick={() => handleNav("contact")}
            className="group hidden items-center gap-2 font-sans text-[13px] uppercase text-primary transition-colors duration-300 hover:text-primary-hover md:inline-flex"
            style={{ letterSpacing: "0.18em" }}
          >
            Let's Talk
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 flex-col items-end justify-center gap-1.5 md:hidden"
          >
            <span
              className="block h-px bg-primary transition-all duration-300"
              style={{
                width: open ? 20 : 22,
                transform: open ? "translateY(4px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block h-px bg-primary transition-all duration-300"
              style={{
                width: open ? 20 : 14,
                transform: open ? "translateY(-3px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-background md:hidden"
          >
            <ul className="flex flex-col items-center gap-8">
              {site.nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    onClick={() => handleNav(item.id)}
                    className="font-display text-4xl text-text-primary transition-colors duration-300 hover:text-primary"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
