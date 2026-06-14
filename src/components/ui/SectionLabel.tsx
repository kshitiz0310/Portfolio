import { motion } from "framer-motion";

interface Props {
  number: string;
  text: string;
}

export function SectionLabel({ number, text }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-4 flex items-center gap-3"
    >
      <span aria-hidden className="block h-px w-5 bg-primary" />
      <span
        className="font-mono text-[11px] uppercase text-primary"
        style={{ letterSpacing: "0.3em" }}
      >
        {number} — {text}
      </span>
    </motion.div>
  );
}
