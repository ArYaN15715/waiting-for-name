import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, pct)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none"
      aria-hidden="true"
      data-ocid="scroll_progress_bar"
    >
      <div
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, #C9A227, #E5C76B)",
          height: "3px",
          transition: "width 0.1s linear",
          willChange: "width",
        }}
      />
    </div>
  );
}
