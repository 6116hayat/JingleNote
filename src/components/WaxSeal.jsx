import { motion } from "framer-motion";

export default function WaxSeal({ visible }) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -30, opacity: 0 }}
      animate={
        visible
          ? { scale: 1, rotate: 0, opacity: 1 }
          : { scale: 0, rotate: -30, opacity: 0 }
      }
      transition={{ type: "spring", stiffness: 260, damping: 16 }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
    >
      <motion.div
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="w-16 h-16 rounded-full bg-christmas grid place-items-center shadow-lg ring-4 ring-christmas/30"
      >
        <span className="text-cream font-heading font-black text-lg">★</span>
      </motion.div>
    </motion.div>
  );
}
