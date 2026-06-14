import { motion } from "framer-motion";
import { Award, Calendar } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { certificationsData } from "@/data/certifications";

export function Certifications() {
  return (
    <section id="certifications" className="relative px-6 py-36 sm:px-10 md:py-44">
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel number="06" text="Certifications" />

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-text-primary mb-16"
          style={{ fontSize: "clamp(36px, 5vw, 56px)", lineHeight: 1.1, fontWeight: 400 }}
        >
          Credentials & Achievements.
        </motion.h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificationsData.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col justify-between rounded-[4px] border bg-card p-6 transition-all duration-500 hover:border-primary/20 hover:shadow-[0_12px_32px_-16px_rgba(201,168,76,0.25)]"
              style={{ borderColor: "rgba(255,255,255,0.05)" }}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/5 border border-primary/10 transition-colors duration-300 group-hover:bg-primary/10 group-hover:border-primary/20">
                    <Award size={18} className="text-primary" />
                  </div>
                  <span className="flex items-center gap-1 font-mono text-[10px] uppercase text-text-muted">
                    <Calendar size={10} />
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-5 font-sans text-base font-semibold text-text-primary group-hover:text-primary transition-colors duration-300 sm:text-lg">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  {cert.issuer}
                </p>

                <p className="mt-4 font-sans text-[13px] leading-relaxed text-text-secondary">
                  {cert.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
