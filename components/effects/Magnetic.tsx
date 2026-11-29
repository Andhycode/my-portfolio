"use client";

import {
  useRef,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({ children, className, strength = 6 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotionRef = useRef<MediaQueryList | null>(null);

  const handlePointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse") {
      return;
    }

    reducedMotionRef.current ??= window.matchMedia(REDUCED_MOTION_QUERY);

    if (reducedMotionRef.current.matches) {
      return;
    }

    const node = ref.current;

    if (!node) {
      return;
    }

    const rect = node.getBoundingClientRect();
    const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 2;
    const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * strength * 2;

    node.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0)`;
  };

  const reset = () => {
    if (ref.current) {
      ref.current.style.transform = "";
    }
  };

  return (
    <span
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      className={cn("magnetic inline-flex", className)}
    >
      {children}
    </span>
  );
}
