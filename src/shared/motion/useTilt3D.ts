import { useCallback, useRef } from "react";
import type { MouseEvent } from "react";

/**
 * High-performance mouse-following 3D tilt & subtle gold foil sheen.
 * Writes directly to DOM styles outside React's render cycle (0 re-renders/frame).
 * Automatically disabled on coarse-pointer touch devices & reduced-motion users.
 */
export function useTilt3D<T extends HTMLElement>(maxDeg = 3.5) {
  const ref = useRef<T | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);

  const canTilt = () => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent<T>) => {
      if (!canTilt() || !ref.current) return;
      const el = ref.current;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * maxDeg * 2;
      const rotateX = (0.5 - y) * maxDeg * 2;

      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = window.requestAnimationFrame(() => {
        el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -5px, 0)`;
        if (sheenRef.current) {
          sheenRef.current.style.opacity = "1";
          sheenRef.current.style.background = `radial-gradient(circle 220px at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(225, 198, 141, 0.22), transparent 72%)`;
        }
      });
    },
    [maxDeg],
  );

  const handleMouseLeave = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    if (ref.current) {
      ref.current.style.transform = "";
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  }, []);

  return { ref, sheenRef, handleMouseMove, handleMouseLeave };
}
