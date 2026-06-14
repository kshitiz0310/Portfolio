import { useCountUp } from "@/hooks/useCountUp";
import { useInView } from "@/hooks/useInView";

interface Props {
  target: number | string;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({ target, suffix = "", duration = 1800 }: Props) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.4);
  const isNumeric = typeof target === "number";
  const value = useCountUp(isNumeric ? (target as number) : 0, duration, inView && isNumeric);

  return (
    <span ref={ref} className="font-display text-[52px] font-medium leading-none text-primary">
      {isNumeric ? value : (target as string)}
      {suffix}
    </span>
  );
}
