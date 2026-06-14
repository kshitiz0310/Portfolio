import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useCustomCursor } from "@/hooks/useCustomCursor";

export function EditorialCursor() {
  const { x, y, variant, label, visible } = useCustomCursor();

  const outerX = useMotionValue(0);
  const outerY = useMotionValue(0);
  const sx = useSpring(outerX, { stiffness: 120, damping: 20, mass: 0.4 });
  const sy = useSpring(outerY, { stiffness: 120, damping: 20, mass: 0.4 });

  useEffect(() => {
    outerX.set(x);
    outerY.set(y);
  }, [x, y, outerX, outerY]);

  const showOuter = variant !== "text";
  const isView = variant === "view";
  const isLink = variant === "link";

  const size = isView ? 64 : isLink ? 44 : 36;

  return (
    <>
      {/* Outer ring */}
      {showOuter && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[200] hidden items-center justify-center rounded-full border md:flex"
          style={{
            x: sx,
            y: sy,
            width: size,
            height: size,
            translateX: "-50%",
            translateY: "-50%",
            borderColor: "rgba(201,168,76,0.6)",
            backgroundColor: isLink || isView ? "rgba(201,168,76,0.1)" : "transparent",
            opacity: visible ? 1 : 0,
            transition:
              "width 0.2s ease, height 0.2s ease, background-color 0.2s ease, opacity 0.2s ease",
          }}
        >
          {isView && label && (
            <span
              className="font-mono text-[10px] uppercase text-primary"
              style={{ letterSpacing: "0.18em" }}
            >
              {label}
            </span>
          )}
        </motion.div>
      )}

      {/* Inner dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[201] hidden rounded-full bg-primary md:block"
        style={{
          x,
          y,
          width: 4,
          height: 4,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.2s ease",
        }}
      />
    </>
  );
}
