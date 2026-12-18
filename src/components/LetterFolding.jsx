import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WaxSeal from "./WaxSeal.jsx";

/**
 * Stages:
 * 0 = letter visible
 * 1 = folding (paper shrinks)
 * 2 = envelope closed (flap down)
 * 3 = wax seal appears
 * 4 = envelope flies away
 * 5 = done (parent shows success)
 */
export default function LetterFolding({ sender, receiver, message, onDone }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 300),
      setTimeout(() => setStage(2), 1100),
      setTimeout(() => setStage(3), 1900),
      setTimeout(() => setStage(4), 2500),
      setTimeout(() => {
        setStage(5);
        onDone?.();
      }, 3400),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <div className="relative w-full max-w-md mx-auto h-[420px] grid place-items-center">
      <AnimatePresence>
        {/* Letter paper */}
        {stage <= 1 && (
          <motion.div
            key="paper"
            initial={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            animate={
              stage === 1
                ? { y: 60, scale: 0.55, rotate: -3, opacity: 0 }
                : { y: 0, scale: 1, rotate: 0, opacity: 1 }
            }
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="paper absolute rounded-2xl p-6 w-full"
          >
            <p className="font-hand text-2xl text-forest">Dear {receiver},</p>
            <p className="font-hand text-xl text-forest/90 mt-3 whitespace-pre-wrap break-words max-h-40 overflow-hidden">
              {message}
            </p>
            <p className="font-hand text-xl text-forest/80 mt-4 text-right">
              — {sender}
            </p>
          </motion.div>
        )}

        {/* Envelope */}
        {stage >= 1 && stage <= 4 && (
          <motion.div
            key="envelope"
            initial={{ scale: 0.6, opacity: 0, y: 40, rotate: 0 }}
            animate={
              stage === 4
                ? {
                    scale: 0.3,
                    opacity: 0,
                    y: -320,
                    x: 180,
                    rotate: 28,
                    transition: { duration: 0.9, ease: "easeIn" },
                  }
                : { scale: 1, opacity: 1, y: 0, rotate: 0 }
            }
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative w-80 h-52 rounded-xl bg-cream border-2 border-gold/50 shadow-xl"
          >
            {/* Envelope body */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cream to-[#f2e6cc]" />

            {/* Bottom + side flaps */}
            <div
              className="absolute inset-0 rounded-xl"
              style={{
                clipPath: "polygon(0 100%, 50% 45%, 100% 100%)",
                background: "#efe2c4",
              }}
            />

            {/* Top flap: open (up) at stage 1, closed (down) at stage >= 2 */}
            <motion.div
              className="absolute inset-x-0 top-0 h-28 origin-top"
              initial={{ rotateX: -180 }}
              animate={{ rotateX: stage >= 2 ? 0 : -180 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
              style={{
                transformStyle: "preserve-3d",
                background: "#A83232",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                borderTopLeftRadius: "0.75rem",
                borderTopRightRadius: "0.75rem",
              }}
            />

            {/* Wax seal */}
            <WaxSeal visible={stage >= 3} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stage captions (optional, nice UX) */}
      <div className="absolute bottom-2 text-sm text-forest/60 font-medium">
        {stage === 1 && "Folding your letter…"}
        {stage === 2 && "Sealing the envelope…"}
        {stage === 3 && "Adding a wax seal…"}
        {stage === 4 && "Sending it off…"}
      </div>
    </div>
  );
}
