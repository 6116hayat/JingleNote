// import { motion } from "framer-motion";
// import { PenLine, Sparkles } from "lucide-react";

// export default function Hero() {
//   return (
//     <section id="top" className="relative overflow-hidden">
//       <div className="max-w-6xl mx-auto px-5 pt-14 pb-20 grid md:grid-cols-2 gap-12 items-center">
//         {/* Copy */}
//         <div>
//           <motion.p
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="inline-flex items-center gap-2 text-gold font-semibold tracking-widest uppercase text-xs mb-4"
//           >
//             <Sparkles size={14} /> A little magic, delivered
//           </motion.p>

//           <motion.h1
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.55, delay: 0.08 }}
//             className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-forest"
//           >
//             Some wishes deserve a{" "}
//             <span className="text-christmas">little magic.</span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.55, delay: 0.16 }}
//             className="mt-5 text-base sm:text-lg text-forest/75 max-w-md"
//           >
//             Write a personal Christmas greeting, fold it into a letter, seal it
//             in an envelope, and send it through a shareable link. No stamps
//             required.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.55, delay: 0.24 }}
//             className="mt-8 flex flex-wrap gap-3"
//           >
//             <a
//               href="#editor"
//               className="inline-flex items-center gap-2 rounded-full bg-christmas text-cream px-6 py-3 font-semibold shadow-lg shadow-christmas/20 hover:-translate-y-0.5 hover:shadow-xl transition"
//             >
//               <PenLine size={18} /> Write a Letter
//             </a>
//             <a
//               href="#how"
//               className="inline-flex items-center rounded-full border border-forest/20 px-6 py-3 font-semibold text-forest hover:bg-forest/5 transition"
//             >
//               How it works
//             </a>
//           </motion.div>
//         </div>

//         {/* Decorative envelope illustration */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
//           animate={{ opacity: 1, scale: 1, rotate: 0 }}
//           transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
//           className="relative mx-auto w-full max-w-sm"
//         >
//           <div className="paper rounded-2xl p-6 rotate-[-2deg]">
//             <div className="h-40 rounded-xl border border-gold/30 bg-cream/60 relative overflow-hidden">
//               {/* Envelope flap */}
//               <div
//                 className="absolute inset-x-0 top-0 h-24 bg-christmas/90"
//                 style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
//               />
//               {/* Wax seal */}
//               <div className="absolute left-1/2 top-20 -translate-x-1/2 w-12 h-12 rounded-full bg-gold shadow-md grid place-items-center text-cream font-bold text-xs">
//                 ★
//               </div>
//             </div>
//             <p className="mt-4 font-hand text-2xl text-forest/80">
//               To someone special…
//             </p>
//             <p className="font-hand text-xl text-forest/50">
//               With love, from me
//             </p>
//           </div>

//           {/* Floating sparkle */}
//           <motion.span
//             animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
//             transition={{ duration: 3, repeat: Infinity }}
//             className="absolute -top-4 -right-2 text-gold"
//           >
//             <Sparkles size={28} />
//           </motion.span>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import { PenLine, Sparkles } from "lucide-react";
import { getTheme } from "../lib/theme.js";

export default function Hero({ theme = "christmas" }) {
  const t = getTheme(theme);

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 pt-14 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-gold font-semibold tracking-widest uppercase text-xs mb-4"
          >
            <Sparkles size={14} /> {t.heroKicker}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-forest"
          >
            {t.heroTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 text-base sm:text-lg text-forest/75 max-w-md"
          >
            Write a personal greeting, fold it into a letter, seal it in an
            envelope, and send it through a shareable link. No stamps required.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#editor"
              className="inline-flex items-center gap-2 rounded-full bg-christmas text-cream px-6 py-3 font-semibold shadow-lg shadow-christmas/20 hover:-translate-y-0.5 hover:shadow-xl transition"
            >
              <PenLine size={18} /> {t.cta}
            </a>
            <a
              href="#how"
              className="inline-flex items-center rounded-full border border-forest/20 px-6 py-3 font-semibold text-forest hover:bg-forest/5 transition"
            >
              How it works
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="paper rounded-2xl p-6 rotate-[-2deg]">
            <div className="h-40 rounded-xl border border-gold/30 bg-cream/60 relative overflow-hidden">
              <div
                className="absolute inset-x-0 top-0 h-24 bg-christmas/90"
                style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              />
              <div className="absolute left-1/2 top-20 -translate-x-1/2 w-12 h-12 rounded-full bg-gold shadow-md grid place-items-center text-cream font-bold text-xs">
                {t.seal}
              </div>
            </div>
            <p className="mt-4 font-hand text-2xl text-forest/80">
              To someone special…
            </p>
            <p className="font-hand text-xl text-forest/50">
              With love, from me
            </p>
          </div>
          <motion.span
            animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-4 -right-2 text-gold"
          >
            <Sparkles size={28} />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
