import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
  index: number;
}

export function ProjectRow({ project, index }: Props) {
  const [hover, setHover] = useState(false);
  const href = project.liveUrl || project.githubUrl || "#";

  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      data-cursor="view"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group relative flex items-center justify-between gap-6 border-b py-6 transition-colors duration-300 hover:bg-surface-1"
      style={{ borderColor: "rgba(255,255,255,0.05)" }}
    >
      <span
        aria-hidden
        className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-y-100"
      />
      <div className="flex items-baseline gap-6 pl-4 sm:pl-6">
        <span className="font-display text-base text-text-muted">{project.number}</span>
        <h3 className="font-sans text-lg font-medium text-text-primary sm:text-xl">
          {project.name}
        </h3>
      </div>

      <div className="hidden flex-1 items-center justify-center md:flex">
        <AnimatePresence>
          {hover && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.25 }}
              className="flex flex-wrap items-center gap-2"
            >
              {project.tech.slice(0, 4).map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] uppercase text-text-secondary"
                  style={{ letterSpacing: "0.15em" }}
                >
                  {t}
                </span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-4 pr-2 sm:pr-4">
        <span className="font-mono text-[11px] text-text-muted">{project.year}</span>
        <span className="text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-2">
          ↗
        </span>
      </div>
    </motion.a>
  );
}
