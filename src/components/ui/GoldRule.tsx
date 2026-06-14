import { motion } from "framer-motion";

interface Props {
  width?: number;
  className?: string;
  delay?: number;
}

export function GoldRule({ width = 64, className = "", delay = 0 }: Props) {
  return (
    <motion.span
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      aria-hidden
      className={`block h-px origin-left bg-primary ${className}`}
      style={{ width }}
    />
  );
}
