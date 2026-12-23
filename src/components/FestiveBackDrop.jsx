import { useEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";

export default function FestiveBackdrop({ theme = "christmas" }) {
  // Pre-generate snowflake positions once
  const flakes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        left: (i * 37) % 100,
        delay: (i * 1.7) % 8,
        duration: 7 + (i % 6),
        size: 4 + (i % 6),
        opacity: 0.45 + (i % 5) * 0.1,
      })),
    [],
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        left: (i * 41) % 100,
        top: (i * 19) % 60,
        delay: (i * 0.7) % 4,
        size: 2 + (i % 3),
      })),
    [],
  );
  const [cursorSnow, setCursorSnow] = useState([]);
  const nextParticleId = useRef(0);

  useEffect(() => {
    if (theme !== "christmas") return undefined;
    let lastMove = 0;
    const handlePointerMove = (event) => {
      const now = Date.now();
      if (now - lastMove < 32) return;
      lastMove = now;
      const group = Array.from({ length: 3 }, (_, index) => {
        const id = nextParticleId.current++;
        return {
          id,
          x: event.clientX + ((id * 13) % 25) - 12,
          y: event.clientY + ((index * 7) % 15) - 7,
          size: 4 + (id % 4),
        };
      });
      setCursorSnow((current) => [...current.slice(-42), ...group]);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [theme]);

  return (
    <div
      aria-hidden
      className="festive-overlay pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* Twinkling stars (more visible for New Year) */}
      {theme === "newyear" &&
        stars.map((s, i) => (
          <span
            key={`star-${i}`}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              boxShadow: "0 0 8px rgba(255,255,255,0.9)",
            }}
          />
        ))}

      {/* Snowfall for Christmas */}
      {theme === "christmas" &&
        flakes.map((f, i) => (
          <span
            key={`flake-${i}`}
            className="absolute top-[-10%] rounded-full bg-white animate-snow"
            style={{
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
              boxShadow: "0 0 6px rgba(255,255,255,0.8)",
            }}
          />
        ))}
      {theme === "christmas" && cursorSnow.map((particle) => (
        <span
          key={particle.id}
          className="cursor-snowflake"
          style={{ left: particle.x, top: particle.y, width: particle.size, height: particle.size }}
          onAnimationEnd={() => setCursorSnow((current) => current.filter((item) => item.id !== particle.id))}
        />
      ))}
    </div>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function celebrate(theme = "christmas") {
  const colors =
    theme === "newyear"
      ? ["#C6A15B", "#6FB3D9", "#F8F0DF", "#ffffff"]
      : ["#A83232", "#234B36", "#C6A15B", "#ffffff"];

  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.6 },
    colors,
  });
}
