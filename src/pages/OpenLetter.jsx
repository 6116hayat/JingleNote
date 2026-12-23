// import { useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { MailOpen, AlertCircle } from "lucide-react";
// import { decodeGreeting } from "../lib/encoding.js";

// export default function OpenLetter({ encoded }) {
//   const greeting = useMemo(() => decodeGreeting(encoded), [encoded]);
//   const [opened, setOpened] = useState(false);

//   if (!greeting) {
//     return (
//       <div className="min-h-screen grid place-items-center px-5">
//         <div className="text-center max-w-md bg-white/70 border border-gold/25 rounded-2xl p-8">
//           <div className="mx-auto w-14 h-14 rounded-full bg-christmas/10 text-christmas grid place-items-center mb-4">
//             <AlertCircle size={26} />
//           </div>
//           <h1 className="font-heading font-black text-2xl text-forest">
//             This link got lost in the snow
//           </h1>
//           <p className="mt-2 text-forest/70">
//             The greeting couldn’t be read. The link may be incomplete or
//             corrupted. Ask the sender for a fresh one.
//           </p>
//           <a
//             href="#/"
//             className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 font-semibold hover:bg-forest/90 transition"
//           >
//             Go to Christmas Mail
//           </a>
//         </div>
//       </div>
//     );
//   }

//   const { sender, receiver, message } = greeting;

//   return (
//     <div className="min-h-screen grid place-items-center px-5 py-12">
//       <div className="w-full max-w-xl">
//         <AnimatePresence mode="wait">
//           {!opened && (
//             <motion.div
//               key="sealed"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9 }}
//               transition={{ duration: 0.4 }}
//               className="text-center"
//             >
//               <p className="font-hand text-2xl text-forest/80 mb-6">
//                 A letter arrived for{" "}
//                 <span className="text-christmas">{receiver}</span>…
//               </p>

//               <motion.button
//                 onClick={() => setOpened(true)}
//                 whileHover={{ scale: 1.03 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="relative mx-auto w-80 h-52 rounded-xl bg-cream border-2 border-gold/50 shadow-xl block"
//               >
//                 {/* Envelope body */}
//                 <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cream to-[#f2e6cc]" />
//                 {/* Bottom flap */}
//                 <div
//                   className="absolute inset-0 rounded-xl"
//                   style={{
//                     clipPath: "polygon(0 100%, 50% 45%, 100% 100%)",
//                     background: "#efe2c4",
//                   }}
//                 />
//                 {/* Top flap (closed) */}
//                 <div
//                   className="absolute inset-x-0 top-0 h-28"
//                   style={{
//                     background: "#A83232",
//                     clipPath: "polygon(0 0, 100% 0, 50% 100%)",
//                     borderTopLeftRadius: "0.75rem",
//                     borderTopRightRadius: "0.75rem",
//                   }}
//                 />
//                 {/* Wax seal */}
//                 <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-christmas grid place-items-center shadow-lg ring-4 ring-christmas/30">
//                   <span className="text-cream font-heading font-black text-lg">
//                     ★
//                   </span>
//                 </div>
//               </motion.button>

//               <p className="mt-6 inline-flex items-center gap-2 text-forest/70 font-medium">
//                 <MailOpen size={18} /> Tap the envelope to open it
//               </p>
//             </motion.div>
//           )}

//           {opened && (
//             <motion.div
//               key="opened"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               {/* Opened envelope backdrop */}
//               <motion.div
//                 initial={{ scale: 1 }}
//                 animate={{ scale: 1.05, opacity: 0.4 }}
//                 transition={{ duration: 0.6 }}
//                 className="pointer-events-none mx-auto w-80 h-52 rounded-xl bg-christmas/10 -mb-40"
//               />

//               {/* Letter */}
//               <motion.div
//                 initial={{ y: 60, opacity: 0, rotate: -2 }}
//                 animate={{ y: 0, opacity: 1, rotate: 0 }}
//                 transition={{ type: "spring", stiffness: 120, damping: 16 }}
//                 className="paper rounded-2xl p-8 relative"
//               >
//                 <p className="font-hand text-3xl text-forest mb-4">
//                   Dear {receiver},
//                 </p>
//                 <p className="font-hand text-2xl leading-relaxed text-forest/90 whitespace-pre-wrap break-words">
//                   {message}
//                 </p>
//                 <p className="font-hand text-2xl text-forest/80 mt-6 text-right">
//                   With love,
//                   <br />
//                   {sender}
//                 </p>
//               </motion.div>

//               <div className="mt-6 text-center">
//                 <a
//                   href="#/"
//                   className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-5 py-2.5 font-semibold text-forest hover:bg-forest/5 transition"
//                 >
//                   Send your own Christmas Mail
//                 </a>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen, AlertCircle } from "lucide-react";
import { decodeGreeting } from "../lib/encoding.js";
import { getTheme } from "../lib/theme.js";
import FestiveBackdrop, { celebrate } from "../components/FestiveBackdrop.jsx";
import ReadAloudButton from "../components/ReadAloudButton.jsx";
import SoundControls from "../components/SoundControls.jsx";
import { useSound } from "../lib/useSound.js";

export default function OpenLetter({ encoded }) {
  const greeting = useMemo(() => decodeGreeting(encoded), [encoded]);
  const [opened, setOpened] = useState(false);
  const sound = useSound(greeting?.theme || "christmas");

  useEffect(() => {
    if (!greeting) return;
    // Apply theme vars to the root so body background changes
    const t = getTheme(greeting.theme);
    Object.entries(t.vars).forEach(([k, v]) =>
      document.documentElement.style.setProperty(k, v),
    );
    document.body.style.backgroundColor = t.vars["--bg"];
    document.body.style.color = t.vars["--secondary"];
  }, [greeting]);

  if (!greeting) {
    return (
      <div className="min-h-screen grid place-items-center px-5">
        <div className="text-center max-w-md bg-white/70 border border-gold/25 rounded-2xl p-8">
          <div className="mx-auto w-14 h-14 rounded-full bg-christmas/10 text-christmas grid place-items-center mb-4">
            <AlertCircle size={26} />
          </div>
          <h1 className="font-heading font-black text-2xl text-forest">
            This link got lost in the snow
          </h1>
          <p className="mt-2 text-forest/70">
            The greeting couldn’t be read. The link may be incomplete or
            corrupted. Ask the sender for a fresh one.
          </p>
          <a
            href="#/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2.5 font-semibold hover:bg-forest/90 transition"
          >
            Go to Christmas Mail
          </a>
        </div>
      </div>
    );
  }

  const { sender, receiver, message, theme } = greeting;
  const t = getTheme(theme);

  const handleOpen = () => {
    void sound.startMusic();
    sound.playBell();
    setOpened(true);
    setTimeout(() => celebrate(theme), 350);
  };

  return (
    <>
      <FestiveBackdrop theme={theme} />
      <div className={`open-letter-page min-h-screen grid place-items-center px-4 py-10 ${theme === "christmas" ? "christmas-opening" : ""}`}>
        <div className="w-full max-w-xl">
          <div className="flex justify-center mb-6">
            <SoundControls sound={sound} />
          </div>

          <AnimatePresence mode="wait">
            {!opened && (
              <motion.div
                key="sealed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="text-center"
              >
                <p className="font-hand text-2xl text-forest/80 mb-6">
                  {t.receiverLine(receiver)}
                </p>

                <motion.button
                  onClick={handleOpen}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative mx-auto w-[280px] sm:w-80 h-48 sm:h-52 rounded-xl bg-cream border-2 border-gold/50 shadow-xl block"
                >
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cream to-[#f2e6cc]" />
                  <div
                    className="absolute inset-0 rounded-xl"
                    style={{
                      clipPath: "polygon(0 100%, 50% 45%, 100% 100%)",
                      background: "#efe2c4",
                    }}
                  />
                  <div
                    className="absolute inset-x-0 top-0 h-28"
                    style={{
                      background: "var(--primary)",
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      borderTopLeftRadius: "0.75rem",
                      borderTopRightRadius: "0.75rem",
                    }}
                  />
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-christmas grid place-items-center shadow-lg ring-4 ring-christmas/30">
                    <span className="text-cream font-heading font-black text-lg">
                      {t.seal}
                    </span>
                  </div>
                </motion.button>

                <p className="mt-6 inline-flex items-center gap-2 text-forest/70 font-medium">
                  <MailOpen size={18} /> Tap the envelope to open it
                </p>
              </motion.div>
            )}

            {opened && (
              <motion.div
                key="opened"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  initial={{ scale: 1 }}
                  animate={{ scale: 1.05, opacity: 0.4 }}
                  transition={{ duration: 0.6 }}
                  className="pointer-events-none mx-auto w-[280px] sm:w-80 h-48 sm:h-52 rounded-xl bg-christmas/10 -mb-40"
                />

                <motion.div
                  initial={{ y: 60, opacity: 0, rotate: -2 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 120, damping: 16 }}
                  className="paper rounded-2xl p-6 sm:p-8 relative"
                >
                  <p className="font-hand text-3xl text-forest mb-4">
                    Dear {receiver},
                  </p>
                  <p className="font-hand text-2xl leading-relaxed text-forest/90 whitespace-pre-wrap break-words">
                    {message}
                  </p>
                  <p className="font-hand text-2xl text-forest/80 mt-6 text-right">
                    With love,
                    <br />
                    {sender}
                  </p>
                </motion.div>

                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <ReadAloudButton
                    text={`Dear ${receiver}. ${message}. With love, ${sender}.`}
                  />
                  <a
                    href="#/"
                    className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-5 py-2.5 font-semibold text-forest hover:bg-forest/5 transition"
                  >
                    Send your own greeting
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
