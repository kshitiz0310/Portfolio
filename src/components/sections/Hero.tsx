import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { site } from "@/config/site.config";

export function Hero() {
  const words = site.name.split(" ");

  return (
    <section id="top" className="relative flex min-h-screen items-center px-6 pt-32 sm:px-10">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-16 md:grid-cols-[55%_45%]">
        {/* LEFT */}
        <div>
          {/* Availability pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5"
            style={{ borderColor: "rgba(201,168,76,0.5)", borderWidth: "0.5px" }}
          >
            <span className="block h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
            <span
              className="font-mono text-[11px] uppercase text-primary"
              style={{ letterSpacing: "0.18em" }}
            >
              Available for Opportunities
            </span>
          </motion.div>

          {/* Name */}
          <h1
            className="mt-8 font-display font-light text-text-primary"
            style={{
              fontSize: "clamp(64px, 9vw, 120px)",
              lineHeight: 0.95,
              fontWeight: 300,
              letterSpacing: "-0.02em",
            }}
          >
            {words.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden pr-[0.25em] align-baseline">
                <motion.span
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Gold rule */}
          <motion.span
            aria-hidden
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="my-6 block h-px bg-primary"
          />

          {/* Role */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="font-sans text-base text-text-secondary"
            style={{ letterSpacing: "0.04em" }}
          >
            {site.title}
          </motion.p>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-4 max-w-md font-sans text-base text-text-muted"
            style={{ lineHeight: 1.7 }}
          >
            {site.bio}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="mt-9 flex flex-wrap items-center gap-8"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center bg-primary px-8 py-3.5 font-sans text-[13px] uppercase text-background transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_8px_32px_rgba(201,168,76,0.25)]"
              style={{ letterSpacing: "0.18em", borderRadius: "2px" }}
            >
              View Work
            </a>
            <a
              href={site.resumeUrl}
              download="Kshitiz_Tiwari_Resume.pdf"
              className="group inline-flex items-center gap-2 font-sans text-[13px] uppercase text-primary"
              style={{ letterSpacing: "0.05em" }}
            >
              Download Resume
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="mt-10 flex items-center gap-5"
          >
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
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden md:block"
        >
          <div className="mx-auto w-full max-w-[340px]">
            <div
              className="relative overflow-hidden group"
              style={{
                aspectRatio: "3 / 4",
                borderRadius: 4,
                border: "1px solid rgba(201,168,76,0.2)",
                background: "linear-gradient(135deg, #1a1a1a 0%, #111 40%, #0a0a0a 100%)",
              }}
            >
              {site.avatarUrl ? (
                <img
                  src={site.avatarUrl}
                  alt={site.name}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                /* Decorative monogram */
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-display italic"
                    style={{ fontSize: 220, lineHeight: 1, color: "rgba(201,168,76,0.18)" }}
                  >
                    {site.firstName[0]}
                  </span>
                </div>
              )}
              {/* Bottom gradient */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10"
                style={{
                  height: "15%",
                  background: "linear-gradient(to bottom, transparent, var(--background))",
                }}
              />
            </div>
            <p
              className="mt-5 text-center font-mono text-[11px] uppercase text-text-muted"
              style={{ letterSpacing: "0.18em" }}
            >
              {site.locationLine}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="block h-1 w-1 rounded-full bg-primary" />
        <span className="block h-10 w-px bg-primary animate-scroll-pulse" />
      </div>
    </section>
  );
}
