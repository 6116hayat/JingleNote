import { motion } from "framer-motion";

/**
 * @param {boolean} sealed  show wax seal + closed flap
 * @param {boolean} showLetter  peeking paper before folding
 * @param {string}  sealText  letter shown on the wax seal
 */
export default function Envelope({
  sealed = true,
  sealText = "★",
  className = "",
}) {
  return (
    <div className={`relative ${className}`} style={{ perspective: 1000 }}>
      {/* Back of envelope */}
      <div className="relative w-full aspect-[4/3] rounded-xl bg-cream border border-gold/40 shadow-xl overflow-hidden">
        {/* Letter peeking out (used during fold) */}
        <motion.div
          initial={false}
          className="absolute left-1/2 -translate-x-1/2 bottom-2 w-[86%] h-[86%] paper rounded-md"
          style={{ transformOrigin: "bottom center" }}
        />

        {/* Envelope body (front pocket) */}
        <div
          className="absolute inset-0 bg-forest"
          style={{
            clipPath: "polygon(0 100%, 0 38%, 50% 68%, 100% 38%, 100% 100%)",
          }}
        />

        {/* Side flaps */}
        <div
          className="absolute inset-0 bg-forest/90"
          style={{ clipPath: "polygon(0 100%, 0 0, 50% 55%)" }}
        />
        <div
          className="absolute inset-0 bg-forest/90"
          style={{ clipPath: "polygon(100% 100%, 100% 0, 50% 55%)" }}
        />

        {/* Top flap that closes */}
        <motion.div
          className="absolute inset-x-0 top-0 origin-top"
          initial={false}
          animate={{ rotateX: sealed ? 0 : -180 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          style={{
            height: "55%",
            transformStyle: "preserve-3d",
          }}
        >
          <div
            className="w-full h-full bg-christmas"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
          />
        </motion.div>

        {/* Wax seal */}
        <motion.div
          initial={false}
          animate={{
            scale: sealed ? 1 : 0,
            opacity: sealed ? 1 : 0,
            rotate: sealed ? 0 : -40,
          }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 16,
            delay: sealed ? 0.55 : 0,
          }}
          className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full grid place-items-center shadow-lg"
          style={{
            background:
              "radial-gradient(circle at 35% 30%, #d9b36a, #A83232 70%)",
          }}
        >
          <span className="text-cream font-bold text-lg">{sealText}</span>
          {/* Subtle scale pulse */}
          <motion.span
            className="absolute inset-0 rounded-full border border-cream/40"
            animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </div>
  );
}
