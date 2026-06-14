import { useEffect, useState } from "react";

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observers: IntersectionObserver[] = [];
    const visibility: Record<string, number> = {};

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visibility[id] = entry.intersectionRatio;
          }
          // pick the most visible
          let best: string | null = null;
          let bestRatio = 0;
          for (const key of ids) {
            const r = visibility[key] ?? 0;
            if (r > bestRatio) {
              bestRatio = r;
              best = key;
            }
          }
          if (best && bestRatio > 0.15) setActive(best);
        },
        { threshold: [0, 0.15, 0.3, 0.5, 0.7, 1] },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);

  return active;
}
