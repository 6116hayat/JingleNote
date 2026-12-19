import { useEffect, useMemo } from "react";
import confetti from "canvas-confetti";

export default function FestiveBackdrop({ theme = "christmas" }) {
  // Pre-generate snowflake positions once
  const flakes = useMemo(
    () =>
      Array.from({ length: 28 }).map(() => ({
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 8,
        size: 4 + Math.random() * 6,
        opacity: 0.4 + Math.random() * 0.5,
      })),
    [],
  );

  const stars = useMemo(
    () =>
      Array.from({ length: 26 }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 60,
        delay: Math.random() * 4,
        size: 2 + Math.random() * 3,
      })),
    [],
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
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
    </div>
  );
}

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
