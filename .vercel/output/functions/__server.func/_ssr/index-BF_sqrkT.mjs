import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { s as site } from "./site.config-Q1T5FV1h.mjs";
import { a as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./server-DdVyiVsv.mjs";
import { L as Lenis } from "../_libs/lenis.mjs";
import "../_libs/seroval.mjs";
import { A as AnimatePresence, m as motion, u as useMotionValue, a as useSpring } from "../_libs/framer-motion.mjs";
import { G as Github, L as Linkedin, M as Mail, b as GraduationCap, C as Calendar, d as MapPin, A as Award, c as LoaderCircle, a as Check } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function CurtainLoader() {
  const [show, setShow] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setShow(false), 2600);
    return () => clearTimeout(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: show && /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      className: "fixed inset-0 z-[100] flex items-center justify-center",
      initial: { opacity: 1 },
      exit: { opacity: 1 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0, transition: { duration: 0.4 } },
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
            className: "relative z-10 flex flex-col items-center gap-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h1",
                {
                  className: "font-display italic text-text-primary",
                  style: { fontSize: 96, lineHeight: 1, fontWeight: 400 },
                  children: site.firstName
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.span,
                {
                  "aria-hidden": true,
                  initial: { width: 0 },
                  animate: { width: 80 },
                  transition: { duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] },
                  className: "block h-px bg-primary"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.span,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: 0.5, delay: 1 },
                  className: "font-mono text-[12px] uppercase text-primary",
                  style: { letterSpacing: "0.3em" },
                  children: site.shortTitle
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { x: 0 },
            exit: { x: "-100%", transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } },
            className: "absolute left-0 top-0 h-full w-1/2 bg-background",
            style: { borderRight: "1px solid rgba(201,168,76,0.08)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { x: 0 },
            exit: { x: "100%", transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } },
            className: "absolute right-0 top-0 h-full w-1/2 bg-background"
          }
        )
      ]
    },
    "loader"
  ) });
}
function useCustomCursor() {
  const [state, setState] = reactExports.useState({
    x: 0,
    y: 0,
    variant: "default",
    visible: false
  });
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    const onMove = (e) => {
      const target = e.target;
      let variant = "default";
      let label;
      if (target) {
        if (target.closest("[data-cursor='view']")) {
          variant = "view";
          label = "VIEW →";
        } else if (target.closest(
          "a, button, [role='button'], input, textarea, select, [data-cursor='link']"
        )) {
          variant = "link";
        } else if (target.closest("[data-cursor='text'], h1, h2, h3")) {
          variant = "text";
        }
      }
      setState((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        variant,
        label,
        visible: true
      }));
    };
    const onLeave = () => setState((prev) => ({ ...prev, visible: false }));
    const onEnter = () => setState((prev) => ({ ...prev, visible: true }));
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);
  return state;
}
function EditorialCursor() {
  const { x, y, variant, label, visible } = useCustomCursor();
  const outerX = useMotionValue(0);
  const outerY = useMotionValue(0);
  const sx = useSpring(outerX, { stiffness: 120, damping: 20, mass: 0.4 });
  const sy = useSpring(outerY, { stiffness: 120, damping: 20, mass: 0.4 });
  reactExports.useEffect(() => {
    outerX.set(x);
    outerY.set(y);
  }, [x, y, outerX, outerY]);
  const showOuter = variant !== "text";
  const isView = variant === "view";
  const isLink = variant === "link";
  const size = isView ? 64 : isLink ? 44 : 36;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    showOuter && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        "aria-hidden": true,
        className: "pointer-events-none fixed left-0 top-0 z-[200] hidden items-center justify-center rounded-full border md:flex",
        style: {
          x: sx,
          y: sy,
          width: size,
          height: size,
          translateX: "-50%",
          translateY: "-50%",
          borderColor: "rgba(201,168,76,0.6)",
          backgroundColor: isLink || isView ? "rgba(201,168,76,0.1)" : "transparent",
          opacity: visible ? 1 : 0,
          transition: "width 0.2s ease, height 0.2s ease, background-color 0.2s ease, opacity 0.2s ease"
        },
        children: isView && label && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "font-mono text-[10px] uppercase text-primary",
            style: { letterSpacing: "0.18em" },
            children: label
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        "aria-hidden": true,
        className: "pointer-events-none fixed left-0 top-0 z-[201] hidden rounded-full bg-primary md:block",
        style: {
          x,
          y,
          width: 4,
          height: 4,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.2s ease"
        }
      }
    )
  ] });
}
function Footer() {
  const [showTop, setShowTop] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "relative border-t", style: { borderColor: "rgba(201,168,76,0.12)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px] px-6 py-16 sm:px-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-10 md:grid-cols-3 md:items-start", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-primary", children: site.initials }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-3 max-w-xs font-sans text-sm text-text-secondary", children: [
            site.name,
            " — ",
            site.shortTitle,
            ", based in ",
            site.location,
            "."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-wrap items-center gap-6 md:justify-center", children: site.nav.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `#${item.id}`,
            className: "font-sans text-[13px] uppercase text-text-muted transition-colors duration-300 hover:text-primary",
            style: { letterSpacing: "0.18em" },
            children: item.label
          }
        ) }, item.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-5 md:justify-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              "aria-label": "GitHub",
              href: site.social.github,
              target: "_blank",
              rel: "noreferrer",
              className: "text-text-muted transition-colors duration-300 hover:text-primary",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Github, { size: 18 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              "aria-label": "LinkedIn",
              href: site.social.linkedin,
              target: "_blank",
              rel: "noreferrer",
              className: "text-text-muted transition-colors duration-300 hover:text-primary",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { size: 18 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              "aria-label": "Email",
              href: `mailto:${site.email}`,
              className: "text-text-muted transition-colors duration-300 hover:text-primary",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 18 })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "mt-14 flex flex-col items-start justify-between gap-3 border-t pt-6 sm:flex-row sm:items-center",
          style: { borderColor: "rgba(255,255,255,0.05)" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[11px] text-text-muted", children: [
              "© 2025 ",
              site.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] text-text-muted", children: "Designed & developed with care." })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showTop && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.button,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 8 },
        transition: { duration: 0.3 },
        onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
        className: "group fixed bottom-8 right-8 z-30 font-sans text-[13px] text-primary",
        style: { letterSpacing: "0.05em" },
        children: [
          "Back to top",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block transition-transform duration-300 group-hover:-translate-y-0.5", children: "↑" })
        ]
      },
      "back-to-top"
    ) })
  ] });
}
function useActiveSection(ids) {
  const [active, setActive] = reactExports.useState(ids[0] ?? null);
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    const observers = [];
    const visibility = {};
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visibility[id] = entry.intersectionRatio;
          }
          let best = null;
          let bestRatio = 0;
          for (const key of ids) {
            const r = visibility[key] ?? 0;
            if (r > bestRatio) {
              bestRatio = r;
              best = key;
            }
          }
          if (best && bestRatio > 0.15) setActive(best);
        },
        { threshold: [0, 0.15, 0.3, 0.5, 0.7, 1] }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);
  return active;
}
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const active = useActiveSection(site.nav.map((n) => n.id));
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  const handleNav = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "header",
      {
        className: "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        style: {
          backgroundColor: scrolled ? "rgba(8,8,8,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.08)" : "1px solid transparent"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5 sm:px-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "#top",
              onClick: (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              },
              className: "font-display text-2xl text-primary transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(201,168,76,0.6)]",
              "aria-label": `${site.name} — Home`,
              children: site.initials
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "hidden items-center gap-9 md:flex", children: site.nav.map((item) => {
            const isActive = active === item.id;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  onClick: () => handleNav(item.id),
                  className: "font-sans text-[13px] uppercase transition-colors duration-300",
                  style: {
                    letterSpacing: "0.18em",
                    color: isActive ? "var(--primary)" : "var(--text-muted)"
                  },
                  onMouseOver: (e) => {
                    if (!isActive)
                      e.currentTarget.style.color = "var(--text-primary)";
                  },
                  onMouseOut: (e) => {
                    if (!isActive)
                      e.currentTarget.style.color = "var(--text-muted)";
                  },
                  children: item.label
                }
              ),
              isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.span,
                {
                  layoutId: "nav-dot",
                  "aria-hidden": true,
                  className: "absolute left-1/2 -bottom-3 h-1 w-1 -translate-x-1/2 rounded-full bg-primary"
                }
              )
            ] }, item.id);
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              onClick: () => handleNav("contact"),
              className: "group hidden items-center gap-2 font-sans text-[13px] uppercase text-primary transition-colors duration-300 hover:text-primary-hover md:inline-flex",
              style: { letterSpacing: "0.18em" },
              children: [
                "Let's Talk",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block transition-transform duration-300 group-hover:translate-x-1", children: "→" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "aria-label": open ? "Close menu" : "Open menu",
              onClick: () => setOpen((v) => !v),
              className: "flex h-8 w-8 flex-col items-end justify-center gap-1.5 md:hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "block h-px bg-primary transition-all duration-300",
                    style: {
                      width: open ? 20 : 22,
                      transform: open ? "translateY(4px) rotate(45deg)" : "none"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "block h-px bg-primary transition-all duration-300",
                    style: {
                      width: open ? 20 : 14,
                      transform: open ? "translateY(-3px) rotate(-45deg)" : "none"
                    }
                  }
                )
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.35 },
        className: "fixed inset-0 z-40 flex items-center justify-center bg-background md:hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col items-center gap-8", children: site.nav.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.li,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => handleNav(item.id),
                className: "font-display text-4xl text-text-primary transition-colors duration-300 hover:text-primary",
                children: item.label
              }
            )
          },
          item.id
        )) })
      },
      "mobile-menu"
    ) })
  ] });
}
function Hero() {
  const words = site.name.split(" ");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "top", className: "relative flex min-h-screen items-center px-6 pt-32 sm:px-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-16 md:grid-cols-[55%_45%]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
            className: "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5",
            style: { borderColor: "rgba(201,168,76,0.5)", borderWidth: "0.5px" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "font-mono text-[11px] uppercase text-primary",
                  style: { letterSpacing: "0.18em" },
                  children: "Available for Opportunities"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "mt-8 font-display font-light text-text-primary",
            style: {
              fontSize: "clamp(64px, 9vw, 120px)",
              lineHeight: 0.95,
              fontWeight: 300,
              letterSpacing: "-0.02em"
            },
            children: words.map((word, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block overflow-hidden pr-[0.25em] align-baseline", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.span,
              {
                initial: { y: 30, opacity: 0 },
                animate: { y: 0, opacity: 1 },
                transition: { duration: 1, delay: 0.5 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
                className: "inline-block",
                children: word
              }
            ) }, i))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.span,
          {
            "aria-hidden": true,
            initial: { width: 0 },
            animate: { width: 64 },
            transition: { duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] },
            className: "my-6 block h-px bg-primary"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 1 },
            className: "font-sans text-base text-text-secondary",
            style: { letterSpacing: "0.04em" },
            children: site.title
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 1.2 },
            className: "mt-4 max-w-md font-sans text-base text-text-muted",
            style: { lineHeight: 1.7 },
            children: site.bio
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 1.4 },
            className: "mt-9 flex flex-wrap items-center gap-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "#projects",
                  onClick: (e) => {
                    e.preventDefault();
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                  },
                  className: "inline-flex items-center bg-primary px-8 py-3.5 font-sans text-[13px] uppercase text-background transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_8px_32px_rgba(201,168,76,0.25)]",
                  style: { letterSpacing: "0.18em", borderRadius: "2px" },
                  children: "View Work"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: site.resumeUrl,
                  download: "Kshitiz_Tiwari_Resume.pdf",
                  className: "group inline-flex items-center gap-2 font-sans text-[13px] uppercase text-primary",
                  style: { letterSpacing: "0.05em" },
                  children: [
                    "Download Resume",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block transition-transform duration-300 group-hover:translate-x-1", children: "→" })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.6, delay: 1.6 },
            className: "mt-10 flex items-center gap-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  "aria-label": "GitHub",
                  href: site.social.github,
                  target: "_blank",
                  rel: "noreferrer",
                  className: "text-text-muted transition-colors duration-300 hover:text-primary",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Github, { size: 18 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  "aria-label": "LinkedIn",
                  href: site.social.linkedin,
                  target: "_blank",
                  rel: "noreferrer",
                  className: "text-text-muted transition-colors duration-300 hover:text-primary",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { size: 18 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  "aria-label": "Email",
                  href: `mailto:${site.email}`,
                  className: "text-text-muted transition-colors duration-300 hover:text-primary",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 18 })
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, scale: 1.02 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 1.4, delay: 0.8, ease: [0.22, 1, 0.36, 1] },
          className: "relative hidden md:block",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto w-full max-w-[340px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "relative overflow-hidden group",
                style: {
                  aspectRatio: "3 / 4",
                  borderRadius: 4,
                  border: "1px solid rgba(201,168,76,0.2)",
                  background: "linear-gradient(135deg, #1a1a1a 0%, #111 40%, #0a0a0a 100%)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: site.avatarUrl,
                      alt: site.name,
                      className: "h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "pointer-events-none absolute inset-x-0 bottom-0 z-10",
                      style: {
                        height: "15%",
                        background: "linear-gradient(to bottom, transparent, var(--background))"
                      }
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "mt-5 text-center font-mono text-[11px] uppercase text-text-muted",
                style: { letterSpacing: "0.18em" },
                children: site.locationLine
              }
            )
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block h-1 w-1 rounded-full bg-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block h-10 w-px bg-primary animate-scroll-pulse" })
    ] })
  ] });
}
function useCountUp(target, duration = 1800, start = false) {
  const [value, setValue] = reactExports.useState(0);
  const startedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (!start || startedRef.current) return;
    startedRef.current = true;
    const startTime = performance.now();
    let raf = 0;
    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}
function useInView(threshold = 0.2, once = true) {
  const ref = reactExports.useRef(null);
  const [inView, setInView] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, once]);
  return [ref, inView];
}
function AnimatedCounter({ target, suffix = "", duration = 1800 }) {
  const [ref, inView] = useInView(0.4);
  const isNumeric = typeof target === "number";
  const value = useCountUp(isNumeric ? target : 0, duration, inView && isNumeric);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, className: "font-display text-[52px] font-medium leading-none text-primary", children: [
    isNumeric ? value : target,
    suffix
  ] });
}
function SectionLabel({ number, text }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 10 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-80px" },
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      className: "mb-4 flex items-center gap-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "block h-px w-5 bg-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "font-mono text-[11px] uppercase text-primary",
            style: { letterSpacing: "0.3em" },
            children: [
              number,
              " — ",
              text
            ]
          }
        )
      ]
    }
  );
}
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "relative px-6 py-36 sm:px-10 md:py-44", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { number: "01", text: "About" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.h2,
      {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: "max-w-3xl font-display text-text-primary",
        style: { fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 },
        children: "Engineering solutions with code and character."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 grid grid-cols-1 gap-14 md:grid-cols-[55%_45%]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: site.about.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.p,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
          className: "max-w-xl font-sans text-base text-text-secondary",
          style: { lineHeight: 1.85 },
          children: p
        },
        i
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: site.stats.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
          className: "group relative rounded-[4px] border bg-card p-7 transition-all duration-500",
          style: { borderColor: "rgba(255,255,255,0.05)" },
          onMouseEnter: (e) => {
            e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)";
            e.currentTarget.style.boxShadow = "0 12px 32px -16px rgba(201,168,76,0.25)";
          },
          onMouseLeave: (e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
            e.currentTarget.style.boxShadow = "none";
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AnimatedCounter,
              {
                target: typeof stat.value === "number" ? stat.value : stat.value,
                suffix: stat.suffix
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-sans text-[13px] text-text-muted", children: stat.label })
          ]
        },
        stat.label
      )) })
    ] })
  ] }) });
}
function SkillTag({ label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center rounded-[2px] border bg-surface-2 px-3.5 py-1.5 font-sans text-[13px] text-text-secondary transition-colors duration-300 hover:border-primary hover:text-text-primary",
      style: { borderColor: "rgba(255,255,255,0.07)" },
      children: label
    }
  );
}
const skillColumns = [
  [
    {
      title: "MERN Stack",
      skills: ["MongoDB", "Express.js", "React.js", "Node.js", "MERN Development"]
    },
    {
      title: "Languages",
      skills: ["Java", "JavaScript", "Python", "SQL"]
    }
  ],
  [
    {
      title: "CS Fundamentals",
      skills: [
        "Data Structures & Algorithms (DSA)",
        "Object-Oriented Programming (OOP)",
        "Database Management (DBMS)",
        "System Design (Basics)"
      ]
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code", "Firebase Auth", "JWT Authentication", "Gemini API"]
    }
  ]
];
const marqueeTech = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Java",
  "JavaScript",
  "Python",
  "Data Structures",
  "Algorithms",
  "DBMS",
  "SQL",
  "Firebase",
  "JWT",
  "Git",
  "GitHub",
  "VS Code",
  "Gemini API",
  "SaaS Architectures"
];
function Skills() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "skills", className: "relative px-6 py-36 sm:px-10 md:py-44", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { number: "02", text: "Skills" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.h2,
      {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: "font-display text-text-primary",
        style: { fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 },
        children: "Built with the right tools."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20", children: skillColumns.map((column, ci) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-12", children: column.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "font-mono text-[11px] uppercase text-primary",
          style: { letterSpacing: "0.2em" },
          children: cat.title
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, className: "mt-2 block h-px w-10 bg-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex flex-wrap gap-2", children: cat.skills.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkillTag, { label: s }, s)) })
    ] }, cat.title)) }, ci)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "mt-24 overflow-hidden border-y",
        style: { borderColor: "rgba(255,255,255,0.05)" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex w-max animate-marquee whitespace-nowrap py-5", children: [...marqueeTech, ...marqueeTech].map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "mx-6 font-mono text-[12px] uppercase",
            style: { letterSpacing: "0.2em", color: "rgba(201,168,76,0.5)" },
            children: [
              t,
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-3 text-text-muted", children: "—" })
            ]
          },
          i
        )) })
      }
    )
  ] }) });
}
const projects = [
  {
    id: "interview-iq",
    number: "01",
    name: "InterviewIQ — AI Interview Preparation Platform",
    year: "2025",
    description: "A full-stack AI-powered SaaS platform enabling users to practice interviews with personalized questions and intelligent feedback. Features a credit-based access model to control API usage.",
    bullets: [
      "Built a MERN-based AI SaaS platform for interview practice with AI-generated questions and feedback.",
      "Developed a resume-driven question generation system (PDF parsing + AI logic) for personalized technical and HR rounds.",
      "Designed a credit-based access model to manage usage and optimize Gemini API costs.",
      "Enabled secure authentication using Firebase Google Auth and JWT-based access control."
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Gemini API", "Firebase", "JWT"],
    liveUrl: "#",
    // placeholder
    githubUrl: "https://github.com/kshitiz0310",
    image: "/interview-iq.png",
    featured: true
  },
  {
    id: "exam-notes",
    number: "02",
    name: "AI Exam Notes Generator",
    year: "2025",
    description: "A production-ready AI-powered web application for generating exam-oriented notes, study materials, summaries, and key questions in one click using optimized prompt structures.",
    bullets: [
      "Engineered a MERN-based AI web platform generating structured notes, diagrams, charts, and key questions.",
      "Integrated Gemini API with structured prompt engineering for highly accurate, syllabus-aligned outputs.",
      "Implemented usage-limiting credit gates and JWT-based authorization rules to control API billing.",
      "Secured onboarding workflows using Firebase Google Authentication."
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini API", "Firebase", "JWT"],
    liveUrl: "#",
    githubUrl: "https://github.com/kshitiz0310"
  },
  {
    id: "bus-booking",
    number: "03",
    name: "Smart Bus Booking System",
    year: "2025",
    description: "A full-stack online bus ticket booking and seat management system engineered as a collaborative capstone project, providing a secure, real-time travel coordination experience.",
    bullets: [
      "Created an interactive, real-time seat selection grid interface using React.",
      "Implemented immediate booking state updates on the backend to prevent concurrent double-booking conflicts.",
      "Engineered role-based access rules supporting separate passenger dashboards and admin panels.",
      "Integrated secure mock payment module to handle ticket checkout safely."
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "CSS", "Git", "GitHub"],
    liveUrl: "#",
    githubUrl: "https://github.com/kshitiz0310"
  }
];
function Projects() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.id !== featured.id);
  const [hovering, setHovering] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "projects", className: "relative px-6 py-36 sm:px-10 md:py-44", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { number: "03", text: "Projects" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.h2,
      {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: "font-display text-text-primary",
        style: { fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 },
        children: "Selected Work."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: "mt-16 grid grid-cols-1 gap-10 rounded-[4px] border bg-surface-1 p-8 md:grid-cols-2 md:gap-12 md:p-12",
        style: { borderColor: "rgba(255,255,255,0.05)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "font-display font-light text-primary",
                style: { fontSize: 80, lineHeight: 1, opacity: 0.3 },
                children: featured.number
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-6 font-sans text-2xl font-semibold text-text-primary md:text-[28px]", children: featured.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-[12px] text-text-muted", children: featured.year }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "mt-5 max-w-md font-sans text-[15px] text-text-secondary",
                style: { lineHeight: 1.7 },
                children: featured.description
              }
            ),
            featured.bullets && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-5 space-y-2.5", children: featured.bullets.map((bullet, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex gap-2.5 font-sans text-[14px] text-text-secondary",
                style: { lineHeight: 1.6 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5", children: "→" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bullet })
                ]
              },
              idx
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex flex-wrap gap-2", children: featured.tech.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkillTag, { label: t }, t)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-8", children: [
              featured.liveUrl && featured.liveUrl !== "#" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: featured.liveUrl,
                  target: "_blank",
                  rel: "noreferrer",
                  className: "group inline-flex items-center gap-2 font-sans text-[13px] text-primary",
                  style: { letterSpacing: "0.04em" },
                  children: [
                    "Live Site",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5", children: "↗" })
                  ]
                }
              ),
              featured.githubUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: featured.githubUrl,
                  target: "_blank",
                  rel: "noreferrer",
                  className: "group inline-flex items-center gap-2 font-sans text-[13px] text-primary",
                  style: { letterSpacing: "0.04em" },
                  children: [
                    "GitHub",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5", children: "↗" })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "relative flex items-center justify-center",
              onMouseEnter: () => setHovering(true),
              onMouseLeave: () => setHovering(false),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  animate: { rotate: hovering ? 0 : -2.5 },
                  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                  className: "relative w-full overflow-hidden rounded-[4px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]",
                  style: {
                    aspectRatio: "4 / 3",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "linear-gradient(135deg, #181818 0%, #0e0e0e 50%, #060606 100%)"
                  },
                  children: [
                    featured.image ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: featured.image,
                        alt: featured.name,
                        className: "h-full w-full object-cover object-top transition-transform duration-700 ease-out",
                        style: {
                          transform: hovering ? "scale(1.05)" : "scale(1)"
                        }
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "font-display italic",
                        style: { fontSize: 120, lineHeight: 1, color: "rgba(201,168,76,0.22)" },
                        children: featured.number
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute left-5 top-5 flex gap-1.5 z-10", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-text-muted" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-text-muted" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-text-muted" })
                    ] })
                  ]
                }
              )
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-24 border-t pt-16", style: { borderColor: "rgba(255,255,255,0.05)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-text-primary mb-10", children: "Other Key Projects" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-8 md:grid-cols-2", children: rest.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
          className: "rounded-[4px] border bg-card p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:border-primary/20 hover:shadow-[0_12px_32px_-16px_rgba(201,168,76,0.2)]",
          style: { borderColor: "rgba(255,255,255,0.05)" },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl text-primary/40", children: p.number }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[11px] text-text-muted", children: p.year })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "mt-4 font-sans text-xl font-bold text-text-primary", children: p.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-sans text-[14px] leading-relaxed text-text-secondary", children: p.description }),
              p.bullets && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "ul",
                {
                  className: "mt-5 space-y-2 border-t pt-4",
                  style: { borderColor: "rgba(255,255,255,0.03)" },
                  children: p.bullets.map((bullet, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex gap-2.5 font-sans text-[13px] text-text-secondary",
                      style: { lineHeight: 1.6 },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5", children: "→" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "max-w-md", children: bullet })
                      ]
                    },
                    idx
                  ))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mb-6", children: p.tech.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "rounded-full bg-surface-2 px-2.5 py-0.5 font-sans text-[11px] text-text-secondary border border-border-subtle",
                  children: t
                },
                t
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6", children: [
                p.liveUrl && p.liveUrl !== "#" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: p.liveUrl,
                    target: "_blank",
                    rel: "noreferrer",
                    className: "group inline-flex items-center gap-1.5 font-sans text-[12px] text-primary",
                    children: [
                      "Demo",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5", children: "↗" })
                    ]
                  }
                ),
                p.githubUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: p.githubUrl,
                    target: "_blank",
                    rel: "noreferrer",
                    className: "group inline-flex items-center gap-1.5 font-sans text-[12px] text-primary",
                    children: [
                      "GitHub",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5", children: "↗" })
                    ]
                  }
                )
              ] })
            ] })
          ]
        },
        p.id
      )) })
    ] })
  ] }) });
}
const experiences = [
  {
    id: "industrial-training",
    role: "Full Stack Web Development Intern (Industrial Training)",
    company: "GLA University (Mathura, UP)",
    period: "June 2025 — July 2025",
    bullets: [
      "Completed intensive job-oriented training covering advanced server design, database management, and UI architecture.",
      "Gained hands-on experience in full-stack architecture including deployment setups, Git workflows, and API design patterns.",
      "Designed and built A Smart Bus Booking System as a capstone project, leading the frontend development team.",
      "Adopted Agile practices, participating in daily standups and incremental feature sprints to manage codebase progress."
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Git", "Agile Methodologies"]
  }
];
function Experience() {
  const [openId, setOpenId] = reactExports.useState(experiences[0]?.id ?? null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "experience", className: "relative px-6 py-36 sm:px-10 md:py-44", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { number: "04", text: "Experience" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.h2,
      {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: "font-display text-text-primary",
        style: { fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 },
        children: "Professional Training."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16", children: experiences.map((exp, i) => {
      const expanded = openId === exp.id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
          className: "relative border-b",
          style: {
            borderColor: "rgba(255,255,255,0.05)",
            backgroundColor: expanded ? "var(--surface-1)" : "transparent"
          },
          children: [
            expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.span,
              {
                layoutId: "exp-active",
                className: "absolute left-0 top-0 h-full w-[2px] bg-primary"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setOpenId(expanded ? null : exp.id),
                className: "group flex w-full items-center gap-6 py-7 pl-4 pr-3 text-left transition-colors duration-300 sm:pl-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "hidden w-40 shrink-0 font-mono text-[12px] uppercase text-text-muted sm:block",
                      style: { letterSpacing: "0.1em" },
                      children: exp.period
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "block font-sans text-[17px] text-text-primary", children: [
                      exp.role,
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-text-muted", children: [
                        "— ",
                        exp.company
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "mt-1 block font-mono text-[11px] uppercase text-text-muted sm:hidden",
                        style: { letterSpacing: "0.1em" },
                        children: exp.period
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.span,
                    {
                      animate: { rotate: expanded ? 45 : 0 },
                      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                      className: "text-xl text-primary",
                      "aria-hidden": true,
                      children: "+"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { height: 0, opacity: 0 },
                animate: { height: "auto", opacity: 1 },
                exit: { height: 0, opacity: 0 },
                transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                className: "overflow-hidden",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-8 pl-4 pr-6 sm:pl-[200px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: exp.bullets.map((b, bi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "li",
                    {
                      className: "flex gap-3 font-sans text-[15px] text-text-secondary",
                      style: { lineHeight: 1.7 },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 shrink-0 text-primary", children: "→" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "max-w-2xl", children: b })
                      ]
                    },
                    bi
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex flex-wrap gap-2", children: exp.tech.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkillTag, { label: t }, t)) })
                ] })
              },
              "content"
            ) })
          ]
        },
        exp.id
      );
    }) })
  ] }) });
}
const educationData = [
  {
    id: "gla-university",
    degree: "Bachelor of Technology in Computer Science (B.Tech CSE)",
    school: "GLA University",
    period: "Sep 2023 — May 2027 (Expected)",
    location: "Mathura, UP",
    details: [
      "Specializing in Full Stack Software Development and AI integration.",
      "Key Core Coursework: Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Database Management Systems (DBMS).",
      "Maintained a strong academic record, actively participating in developer student groups and coding contests."
    ]
  },
  {
    id: "high-school",
    degree: "High School & Intermediate (PCM)",
    school: "Ambika Devi High School",
    period: "June 2018 — May 2022",
    location: "Mirzapur, UP",
    details: [
      "Completed secondary education and Intermediate board with focus on Physics, Chemistry, and Mathematics (PCM)."
    ]
  }
];
function Education() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "education", className: "relative px-6 py-36 sm:px-10 md:py-44", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { number: "05", text: "Education" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.h2,
      {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: "font-display text-text-primary mb-16",
        style: { fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 },
        children: "Academic Journey."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative border-l border-border pl-6 ml-4 space-y-12 sm:pl-8 sm:ml-6", children: educationData.map((edu, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, x: -16 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
        className: "group relative",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-background border border-primary transition-all duration-300 group-hover:bg-primary sm:-left-[39px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-1.5 rounded-full bg-primary group-hover:bg-background" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-[4px] border bg-card p-6 transition-all duration-500 hover:border-primary/20 hover:shadow-[0_12px_32px_-16px_rgba(201,168,76,0.2)]",
              style: { borderColor: "rgba(255,255,255,0.05)" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "flex items-center gap-2.5 font-sans text-lg font-semibold text-text-primary sm:text-xl", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { size: 18, className: "text-primary" }),
                      edu.school
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-sans text-[15px] text-primary/90 font-medium", children: edu.degree })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 text-text-muted font-mono text-[11px] uppercase tracking-wider", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 12, className: "text-text-muted" }),
                      edu.period
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "//" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 12, className: "text-text-muted" }),
                      edu.location
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "ul",
                  {
                    className: "mt-5 space-y-2 border-t pt-4",
                    style: { borderColor: "rgba(255,255,255,0.03)" },
                    children: edu.details.map((bullet, bi) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "li",
                      {
                        className: "flex gap-2.5 font-sans text-[14px] text-text-secondary",
                        style: { lineHeight: 1.6 },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary mt-0.5", children: "→" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: bullet })
                        ]
                      },
                      bi
                    ))
                  }
                )
              ]
            }
          )
        ]
      },
      edu.id
    )) })
  ] }) });
}
const certificationsData = [
  {
    id: "oracle-genai",
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle Certified Professional",
    date: "Oct 2025",
    description: "Advanced certification focusing on designing, training, deploying, and managing generative AI models, LLMs, and retrieval-augmented generation (RAG) architectures on Oracle Cloud."
  },
  {
    id: "scaler-dbms",
    title: "DBMS Course — Fundamentals & Advanced Concepts",
    issuer: "Scaler Academy",
    date: "Nov 2024",
    description: "Rigorous coursework mastering SQL, transaction isolation levels, indexing, normalization, and relational schema design."
  },
  {
    id: "futureskills-prime",
    title: "Prompt Engineering: Parameters and Use Cases",
    issuer: "Futureskills Prime",
    date: "2025",
    description: "Hands-on certification in optimizing prompt structures, parameters (temperature, top-k/p), and implementing prompt design for production-grade AI applications."
  }
];
function Certifications() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "certifications", className: "relative px-6 py-36 sm:px-10 md:py-44", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { number: "06", text: "Certifications" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.h2,
      {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: "font-display text-text-primary mb-16",
        style: { fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 },
        children: "Credentials & Achievements."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3", children: certificationsData.map((cert, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
        className: "group relative flex flex-col justify-between rounded-[4px] border bg-card p-6 transition-all duration-500 hover:border-primary/20 hover:shadow-[0_12px_32px_-16px_rgba(201,168,76,0.25)]",
        style: { borderColor: "rgba(255,255,255,0.05)" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-full bg-primary/5 border border-primary/10 transition-colors duration-300 group-hover:bg-primary/10 group-hover:border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 18, className: "text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 font-mono text-[10px] uppercase text-text-muted", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 10 }),
              cert.date
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-sans text-base font-semibold text-text-primary group-hover:text-primary transition-colors duration-300 sm:text-lg", children: cert.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-mono text-[11px] uppercase tracking-wider text-text-muted", children: cert.issuer }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 font-sans text-[13px] leading-relaxed text-text-secondary", children: cert.description })
        ] })
      },
      cert.id
    )) })
  ] }) });
}
function FloatingLabel(props) {
  const id = reactExports.useId();
  const { label, multiline, ...rest } = props;
  const [focused, setFocused] = reactExports.useState(false);
  const [hasValue, setHasValue] = reactExports.useState(false);
  const floating = focused || hasValue;
  const sharedClass = "peer block w-full border-b bg-transparent pb-2 pt-6 font-sans text-[15px] text-text-primary placeholder-transparent transition-colors duration-300 focus:outline-none";
  const borderStyle = {
    borderColor: focused ? "var(--primary)" : "var(--text-muted)",
    borderBottomWidth: "1px"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    multiline ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        id,
        ...rest,
        rows: rest.rows ?? 6,
        className: sharedClass + " resize-none",
        style: borderStyle,
        onFocus: (e) => {
          setFocused(true);
          rest.onFocus?.(e);
        },
        onBlur: (e) => {
          setFocused(false);
          setHasValue(!!e.target.value);
          rest.onBlur?.(e);
        },
        onChange: (e) => {
          setHasValue(!!e.target.value);
          rest.onChange?.(e);
        },
        placeholder: label
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id,
        ...rest,
        className: sharedClass,
        style: borderStyle,
        onFocus: (e) => {
          setFocused(true);
          rest.onFocus?.(e);
        },
        onBlur: (e) => {
          setFocused(false);
          setHasValue(!!e.target.value);
          rest.onBlur?.(e);
        },
        onChange: (e) => {
          setHasValue(!!e.target.value);
          rest.onChange?.(e);
        },
        placeholder: label
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: id,
        className: "pointer-events-none absolute left-0 font-mono uppercase transition-all duration-300",
        style: {
          top: floating ? 0 : 24,
          fontSize: floating ? 10 : 13,
          letterSpacing: "0.18em",
          color: focused ? "var(--primary)" : "var(--text-muted)"
        },
        children: label
      }
    )
  ] });
}
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const sendContactEmail = createServerFn({
  method: "POST"
}).inputValidator(objectType({
  name: stringType().min(1, "Name is required"),
  email: stringType().email("Invalid email address"),
  subject: stringType().min(1, "Subject is required"),
  message: stringType().min(1, "Message is required")
})).handler(createSsrRpc("9c6bbcc38ff832edead4ab27296aff8211eb16e33754aa39f39fe680989058fa"));
function Contact() {
  const [status, setStatus] = reactExports.useState("idle");
  const [form, setForm] = reactExports.useState({ name: "", email: "", subject: "", message: "" });
  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await sendContactEmail({
        data: {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message
        }
      });
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4e3);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4e3);
    }
  };
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "contact", className: "relative px-6 py-36 sm:px-10 md:py-44", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-[1200px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { number: "07", text: "Contact" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.h2,
      {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
        className: "mx-auto mt-2 max-w-3xl text-center font-display font-light italic text-text-primary",
        style: { fontSize: "clamp(40px, 6vw, 72px)", lineHeight: 1.1 },
        children: [
          "Let's build something",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.span,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: "-60px" },
              transition: { duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
              className: "text-primary",
              children: "worth remembering."
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.p,
      {
        initial: { opacity: 0, y: 10 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.6, delay: 0.3 },
        className: "mx-auto mt-6 max-w-md text-center font-sans text-base text-text-muted",
        style: { lineHeight: 1.7 },
        children: site.contactSubtext
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3", children: [
      { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
      {
        icon: Linkedin,
        label: "LinkedIn",
        value: "Connect on LinkedIn",
        href: site.social.linkedin
      },
      {
        icon: Calendar,
        label: "Schedule",
        value: "Book a 30-min call",
        href: site.calendlyUrl
      }
    ].map(({ icon: Icon, label, value, href }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.a,
      {
        href,
        target: href.startsWith("http") ? "_blank" : void 0,
        rel: "noreferrer",
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
        className: "group rounded-[4px] border bg-card p-6 transition-all duration-500 hover:-translate-y-0.5",
        style: { borderColor: "rgba(255,255,255,0.05)" },
        onMouseEnter: (e) => {
          e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
        },
        onMouseLeave: (e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: "text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "mt-4 font-mono text-[11px] uppercase text-text-muted",
              style: { letterSpacing: "0.18em" },
              children: label
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 font-sans text-[14px] text-text-primary", children: value })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "mx-auto mt-20 max-w-[600px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-10 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FloatingLabel,
          {
            label: "Name",
            name: "name",
            value: form.name,
            onChange: update("name"),
            required: true
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FloatingLabel,
          {
            label: "Email",
            type: "email",
            name: "email",
            value: form.email,
            onChange: update("email"),
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        FloatingLabel,
        {
          label: "Subject",
          name: "subject",
          value: form.subject,
          onChange: update("subject"),
          required: true
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        FloatingLabel,
        {
          label: "Message",
          multiline: true,
          name: "message",
          value: form.message,
          onChange: update("message"),
          required: true
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 flex flex-col items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "submit",
            disabled: status === "sending",
            className: "inline-flex items-center gap-3 bg-primary px-10 py-3.5 font-sans text-[13px] uppercase text-background transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_8px_32px_rgba(201,168,76,0.25)] disabled:opacity-70",
            style: { letterSpacing: "0.18em", borderRadius: "2px" },
            children: [
              status === "sending" && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }),
              status === "sent" && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14 }),
              status === "sending" ? "Sending" : status === "sent" ? "Sent" : "Send Message →"
            ]
          }
        ),
        status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "font-mono text-[11px] uppercase text-red-400",
            style: { letterSpacing: "0.15em" },
            children: "Something went wrong — please email me directly."
          }
        )
      ] })
    ] })
  ] }) });
}
function useLenis() {
  reactExports.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
function Index() {
  useLenis();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "relative bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CurtainLoader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorialCursor, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grain-overlay", "aria-hidden": true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(About, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skills, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Projects, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Experience, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Education, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Certifications, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Contact, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {})
  ] });
}
export {
  Index as component
};
