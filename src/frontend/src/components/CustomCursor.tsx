import { useEffect, useRef, useState } from "react";

const CLICKABLE =
  'a, button, [role="button"], input, textarea, select, label, [data-ocid], [tabindex]';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const expandedRef = useRef(false);
  const posRef = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Only activate on fine pointer (desktop)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element;
      expandedRef.current = !!target?.closest(CLICKABLE);
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });

    // Laggy ring loop using refs — no stale closure issue
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const animate = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (dot && ring) {
        const { x, y } = posRef.current;
        // Dot — instant
        dot.style.transform = `translate(${x - 4}px, ${y - 4}px)`;
        // Ring — lagged
        ringPos.current.x = lerp(ringPos.current.x, x, 0.12);
        ringPos.current.y = lerp(ringPos.current.y, y, 0.12);
        const scale = expandedRef.current ? 2 : 1;
        ring.style.transform = `translate(${ringPos.current.x - 14}px, ${ringPos.current.y - 14}px) scale(${scale})`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        data-ocid="custom_cursor_dot"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#C9A227",
          pointerEvents: "none",
          zIndex: 99999,
          willChange: "transform",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.2s ease",
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        data-ocid="custom_cursor_ring"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 28,
          height: 28,
          borderRadius: "50%",
          border: "1.5px solid #C9A227",
          pointerEvents: "none",
          zIndex: 99998,
          willChange: "transform",
          opacity: visible ? 0.7 : 0,
          transition:
            "opacity 0.2s ease, transform 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      />
    </>
  );
}
