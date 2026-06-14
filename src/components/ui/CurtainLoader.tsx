import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/config/site.config";

export function CurtainLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          {/* Centerpiece */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.4 } }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-5"
          >
            <h1
              className="font-display italic text-text-primary"
              style={{ fontSize: 96, lineHeight: 1, fontWeight: 400 }}
            >
              {site.firstName}
            </h1>
            <motion.span
              aria-hidden
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="block h-px bg-primary"
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="font-mono text-[12px] uppercase text-primary"
              style={{ letterSpacing: "0.3em" }}
            >
              {site.shortTitle}
            </motion.span>
          </motion.div>

          {/* Left curtain */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "-100%", transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute left-0 top-0 h-full w-1/2 bg-background"
            style={{ borderRight: "1px solid rgba(201,168,76,0.08)" }}
          />
          {/* Right curtain */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "100%", transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute right-0 top-0 h-full w-1/2 bg-background"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
