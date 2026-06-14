import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SkillTag } from "@/components/ui/SkillTag";
import { marqueeTech, skillColumns } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="relative px-6 py-36 sm:px-10 md:py-44">
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel number="02" text="Skills" />

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-text-primary"
          style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 }}
        >
          Built with the right tools.
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">
          {skillColumns.map((column, ci) => (
            <div key={ci} className="space-y-12">
              {column.map((cat) => (
                <div key={cat.title}>
                  <div
                    className="font-mono text-[11px] uppercase text-primary"
                    style={{ letterSpacing: "0.2em" }}
                  >
                    {cat.title}
                  </div>
                  <span aria-hidden className="mt-2 block h-px w-10 bg-primary" />
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((s) => (
                      <SkillTag key={s} label={s} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Marquee */}
        <div
          className="mt-24 overflow-hidden border-y"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <div className="flex w-max animate-marquee whitespace-nowrap py-5">
            {[...marqueeTech, ...marqueeTech].map((t, i) => (
              <span
                key={i}
                className="mx-6 font-mono text-[12px] uppercase"
                style={{ letterSpacing: "0.2em", color: "rgba(201,168,76,0.5)" }}
              >
                {t} <span className="mx-3 text-text-muted">—</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
