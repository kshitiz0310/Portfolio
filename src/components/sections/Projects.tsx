import { motion } from "framer-motion";
import { useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProjectRow } from "@/components/ui/ProjectRow";
import { SkillTag } from "@/components/ui/SkillTag";
import { projects } from "@/data/projects";

export function Projects() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.id !== featured.id);
  const [hovering, setHovering] = useState(false);

  return (
    <section id="projects" className="relative px-6 py-36 sm:px-10 md:py-44">
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel number="03" text="Projects" />

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-text-primary"
          style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 }}
        >
          Selected Work.
        </motion.h2>

        {/* Featured */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-1 gap-10 rounded-[4px] border bg-surface-1 p-8 md:grid-cols-2 md:gap-12 md:p-12"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <div>
            <div
              className="font-display font-light text-primary"
              style={{ fontSize: 80, lineHeight: 1, opacity: 0.3 }}
            >
              {featured.number}
            </div>
            <h3 className="mt-6 font-sans text-2xl font-semibold text-text-primary md:text-[28px]">
              {featured.name}
            </h3>
            <p className="mt-1 font-mono text-[12px] text-text-muted">{featured.year}</p>
            <p
              className="mt-5 max-w-md font-sans text-[15px] text-text-secondary"
              style={{ lineHeight: 1.7 }}
            >
              {featured.description}
            </p>

            {featured.bullets && (
              <ul className="mt-5 space-y-2.5">
                {featured.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex gap-2.5 font-sans text-[14px] text-text-secondary"
                    style={{ lineHeight: 1.6 }}
                  >
                    <span className="text-primary mt-0.5">→</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {featured.tech.map((t) => (
                <SkillTag key={t} label={t} />
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-8">
              {featured.liveUrl && featured.liveUrl !== "#" && (
                <a
                  href={featured.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 font-sans text-[13px] text-primary"
                  style={{ letterSpacing: "0.04em" }}
                >
                  Live Site
                  <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              )}
              {featured.githubUrl && (
                <a
                  href={featured.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 font-sans text-[13px] text-primary"
                  style={{ letterSpacing: "0.04em" }}
                >
                  GitHub
                  <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              )}
            </div>
          </div>

          <div
            className="relative flex items-center justify-center"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            <motion.div
              animate={{ rotate: hovering ? 0 : -2.5 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full overflow-hidden rounded-[4px] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
              style={{
                aspectRatio: "4 / 3",
                border: "1px solid rgba(255,255,255,0.08)",
                background: "linear-gradient(135deg, #181818 0%, #0e0e0e 50%, #060606 100%)",
              }}
            >
              {featured.image ? (
                <img
                  src={featured.image}
                  alt={featured.name}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out"
                  style={{
                    transform: hovering ? "scale(1.05)" : "scale(1)",
                  }}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-display italic"
                    style={{ fontSize: 120, lineHeight: 1, color: "rgba(201,168,76,0.22)" }}
                  >
                    {featured.number}
                  </span>
                </div>
              )}
              <div className="absolute left-5 top-5 flex gap-1.5 z-10">
                <span className="h-2 w-2 rounded-full bg-text-muted" />
                <span className="h-2 w-2 rounded-full bg-text-muted" />
                <span className="h-2 w-2 rounded-full bg-text-muted" />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Other Projects Grid */}
        <div className="mt-24 border-t pt-16" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          <h3 className="font-display text-2xl text-text-primary mb-10">Other Key Projects</h3>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {rest.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[4px] border bg-card p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 hover:border-primary/20 hover:shadow-[0_12px_32px_-16px_rgba(201,168,76,0.2)]"
                style={{ borderColor: "rgba(255,255,255,0.05)" }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl text-primary/40">{p.number}</span>
                    <span className="font-mono text-[11px] text-text-muted">{p.year}</span>
                  </div>
                  <h4 className="mt-4 font-sans text-xl font-bold text-text-primary">{p.name}</h4>
                  <p className="mt-4 font-sans text-[14px] leading-relaxed text-text-secondary">
                    {p.description}
                  </p>
                  {p.bullets && (
                    <ul
                      className="mt-5 space-y-2 border-t pt-4"
                      style={{ borderColor: "rgba(255,255,255,0.03)" }}
                    >
                      {p.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex gap-2.5 font-sans text-[13px] text-text-secondary"
                          style={{ lineHeight: 1.6 }}
                        >
                          <span className="text-primary mt-0.5">→</span>
                          <span className="max-w-md">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-8">
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-surface-2 px-2.5 py-0.5 font-sans text-[11px] text-text-secondary border border-border-subtle"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-6">
                    {p.liveUrl && p.liveUrl !== "#" && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 font-sans text-[12px] text-primary"
                      >
                        Demo{" "}
                        <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                          ↗
                        </span>
                      </a>
                    )}
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 font-sans text-[12px] text-primary"
                      >
                        GitHub{" "}
                        <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                          ↗
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
