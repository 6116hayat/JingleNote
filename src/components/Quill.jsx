import { motion } from "framer-motion";

export default function Quill({ isTyping, progress = 0 }) {
  // progress: 0..1 based on message length, used for vertical drift
  const drift = progress * 120; // px

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute -right-2 top-0 select-none"
      animate={{
        rotate: isTyping ? [-8, 6, -8] : -6,
        y: drift,
      }}
      transition={{
        rotate: isTyping
          ? { duration: 0.6, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.3 },
        y: { type: "spring", stiffness: 120, damping: 18 },
      }}
    >
      {/* Simple SVG quill */}
      <svg width="56" height="120" viewBox="0 0 56 120" fill="none">
        <path
          d="M40 6C22 18 14 38 12 62c-2 22 2 38 8 52 2-16 6-30 12-42 8-16 18-26 22-46 2-10-4-18-14-20Z"
          fill="#C6A15B"
          stroke="#234B36"
          strokeWidth="2"
        />
        <path
          d="M18 114c2-22 8-42 20-62"
          stroke="#234B36"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
