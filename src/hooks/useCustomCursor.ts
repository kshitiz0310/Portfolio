import { useEffect, useState } from "react";

export type CursorVariant = "default" | "link" | "text" | "view";

interface CursorState {
  x: number;
  y: number;
  variant: CursorVariant;
  label?: string;
  visible: boolean;
}

export function useCustomCursor() {
  const [state, setState] = useState<CursorState>({
    x: 0,
    y: 0,
    variant: "default",
    visible: false,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      let variant: CursorVariant = "default";
      let label: string | undefined;

      if (target) {
        if (target.closest("[data-cursor='view']")) {
          variant = "view";
          label = "VIEW →";
        } else if (
          target.closest(
            "a, button, [role='button'], input, textarea, select, [data-cursor='link']",
          )
        ) {
          variant = "link";
        } else if (target.closest("[data-cursor='text'], h1, h2, h3")) {
          variant = "text";
        }
      }

      setState((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
        variant,
        label,
        visible: true,
      }));
    };

    const onLeave = () => setState((prev) => ({ ...prev, visible: false }));
    const onEnter = () => setState((prev) => ({ ...prev, visible: true }));

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return state;
}
