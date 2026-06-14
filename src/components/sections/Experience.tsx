import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SkillTag } from "@/components/ui/SkillTag";
import { experiences } from "@/data/experience";

export function Experience() {
  const [openId, setOpenId] = useState<string | null>(experiences[0]?.id ?? null);

  return (
    <section id="experience" className="relative px-6 py-36 sm:px-10 md:py-44">
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel number="04" text="Experience" />

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-text-primary"
          style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 }}
        >
          Professional Training.
        </motion.h2>

        <div className="mt-16">
          {experiences.map((exp, i) => {
            const expanded = openId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative border-b"
                style={{
                  borderColor: "rgba(255,255,255,0.05)",
                  backgroundColor: expanded ? "var(--surface-1)" : "transparent",
                }}
              >
                {expanded && (
                  <motion.span
                    layoutId="exp-active"
                    className="absolute left-0 top-0 h-full w-[2px] bg-primary"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setOpenId(expanded ? null : exp.id)}
                  className="group flex w-full items-center gap-6 py-7 pl-4 pr-3 text-left transition-colors duration-300 sm:pl-6"
                >
                  <span
                    className="hidden w-40 shrink-0 font-mono text-[12px] uppercase text-text-muted sm:block"
                    style={{ letterSpacing: "0.1em" }}
                  >
                    {exp.period}
                  </span>
                  <span className="flex-1">
                    <span className="block font-sans text-[17px] text-text-primary">
                      {exp.role} <span className="text-text-muted">— {exp.company}</span>
                    </span>
                    <span
                      className="mt-1 block font-mono text-[11px] uppercase text-text-muted sm:hidden"
                      style={{ letterSpacing: "0.1em" }}
                    >
                      {exp.period}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: expanded ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-xl text-primary"
                    aria-hidden
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-4 pr-6 sm:pl-[200px]">
                        <ul className="space-y-3">
                          {exp.bullets.map((b, bi) => (
                            <li
                              key={bi}
                              className="flex gap-3 font-sans text-[15px] text-text-secondary"
                              style={{ lineHeight: 1.7 }}
                            >
                              <span className="mt-1 shrink-0 text-primary">→</span>
                              <span className="max-w-2xl">{b}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {exp.tech.map((t) => (
                            <SkillTag key={t} label={t} />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
