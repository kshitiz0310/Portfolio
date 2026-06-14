import type { Variants } from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1] as const;
const cinematic = [0.76, 0, 0.24, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: easeOut } },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

export const wordReveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: easeOut },
  },
};

export const curtainLeft: Variants = {
  initial: { x: 0 },
  exit: {
    x: "-100%",
    transition: { duration: 1.1, ease: cinematic, delay: 0.1 },
  },
};

export const curtainRight: Variants = {
  initial: { x: 0 },
  exit: {
    x: "100%",
    transition: { duration: 1.1, ease: cinematic, delay: 0.1 },
  },
};

export const accordionExpand: Variants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: 0.45, ease: easeOut },
      opacity: { duration: 0.3, delay: 0.1 },
    },
  },
};

export const rowHover: Variants = {
  rest: { x: 0 },
  hover: { x: 6, transition: { duration: 0.35, ease: easeOut } },
};

export const goldRuleGrow: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.6, ease: easeOut },
  },
};
