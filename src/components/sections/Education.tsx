import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { educationData } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="relative px-6 py-36 sm:px-10 md:py-44">
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel number="05" text="Education" />

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-text-primary mb-16"
          style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 }}
        >
          Academic Journey.
        </motion.h2>

        <div className="relative border-l border-border pl-6 ml-4 space-y-12 sm:pl-8 sm:ml-6">
          {educationData.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-background border border-primary transition-all duration-300 group-hover:bg-primary sm:-left-[39px]">
                <div className="h-1.5 w-1.5 rounded-full bg-primary group-hover:bg-background" />
              </div>

              <div
                className="rounded-[4px] border bg-card p-6 transition-all duration-500 hover:border-primary/20 hover:shadow-[0_12px_32px_-16px_rgba(201,168,76,0.2)]"
                style={{ borderColor: "rgba(255,255,255,0.05)" }}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="flex items-center gap-2.5 font-sans text-lg font-semibold text-text-primary sm:text-xl">
                      <GraduationCap size={18} className="text-primary" />
                      {edu.school}
                    </h3>
                    <p className="mt-1 font-sans text-[15px] text-primary/90 font-medium">
                      {edu.degree}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-text-muted font-mono text-[11px] uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} className="text-text-muted" />
                      {edu.period}
                    </span>
                    <span className="hidden sm:inline">//</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} className="text-text-muted" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <ul
                  className="mt-5 space-y-2 border-t pt-4"
                  style={{ borderColor: "rgba(255,255,255,0.03)" }}
                >
                  {edu.details.map((bullet, bi) => (
                    <li
                      key={bi}
                      className="flex gap-2.5 font-sans text-[14px] text-text-secondary"
                      style={{ lineHeight: 1.6 }}
                    >
                      <span className="text-primary mt-0.5">→</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
