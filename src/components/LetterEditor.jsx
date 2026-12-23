// import { useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Send, RotateCcw } from "lucide-react";
// import Quill from "./Quill.jsx";
// import LetterFolding from "./LetterFolding.jsx";
// import SharePanel from "./SharePanel.jsx";
// import { buildShareUrl } from "../lib/encoding.js";

// export default function LetterEditor() {
//   const [sender, setSender] = useState("");
//   const [receiver, setReceiver] = useState("");
//   const [message, setMessage] = useState("");
//   const [isTyping, setIsTyping] = useState(false);
//   const [phase, setPhase] = useState("edit"); // 'edit' | 'folding' | 'sent'

//   const [shareUrl, setShareUrl] = useState("");

//   const canSend = sender.trim() && receiver.trim() && message.trim();

//   // Typing illusion: mark typing for 600ms after each keystroke
//   const typingTimer = useMemo(() => ({ id: null }), []);
//   const handleMessageChange = (e) => {
//     setMessage(e.target.value);
//     setIsTyping(true);
//     clearTimeout(typingTimer.id);
//     typingTimer.id = setTimeout(() => setIsTyping(false), 600);
//   };

//   const progress = Math.min(message.length / 400, 1);

//   const handleSend = () => {
//     if (!canSend) return;
//     setPhase("folding");
//   };

//   const handleFoldingDone = () => {
//     const url = buildShareUrl({ sender, receiver, message });

//     setShareUrl(url);

//     setPhase("sent");
//   };

//   const reset = () => {
//     setPhase("edit");
//     setSender("");
//     setReceiver("");
//     setMessage("");

//     setShareUrl("");
//   };

//   return (
//     <section id="editor" className="max-w-6xl mx-auto px-5 py-16">
//       <div className="text-center mb-10">
//         <h2 className="font-heading font-black text-3xl sm:text-4xl text-forest">
//           Write your letter
//         </h2>
//         <p className="mt-2 text-forest/70">
//           Fill in the details and watch your greeting come to life.
//         </p>
//       </div>

//       <AnimatePresence mode="wait">
//         {phase === "edit" && (
//           <motion.div
//             key="edit"
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -12 }}
//             transition={{ duration: 0.35 }}
//             className="grid lg:grid-cols-2 gap-8 items-start"
//           >
//             {/* Form */}
//             <div className="bg-white/70 backdrop-blur rounded-2xl p-6 border border-gold/25 shadow-sm">
//               <div className="grid sm:grid-cols-2 gap-4">
//                 <label className="block">
//                   <span className="text-sm font-semibold text-forest/80">
//                     From
//                   </span>
//                   <input
//                     type="text"
//                     value={sender}
//                     onChange={(e) => setSender(e.target.value)}
//                     placeholder="Your name"
//                     className="mt-1 w-full rounded-xl border border-gold/30 bg-cream/50 px-4 py-2.5 outline-none focus:ring-2 focus:ring-christmas/40"
//                   />
//                 </label>
//                 <label className="block">
//                   <span className="text-sm font-semibold text-forest/80">
//                     To
//                   </span>
//                   <input
//                     type="text"
//                     value={receiver}
//                     onChange={(e) => setReceiver(e.target.value)}
//                     placeholder="Their name"
//                     className="mt-1 w-full rounded-xl border border-gold/30 bg-cream/50 px-4 py-2.5 outline-none focus:ring-2 focus:ring-christmas/40"
//                   />
//                 </label>
//               </div>

//               <label className="block mt-4">
//                 <span className="text-sm font-semibold text-forest/80">
//                   Message
//                 </span>
//                 <textarea
//                   value={message}
//                   onChange={handleMessageChange}
//                   rows={7}
//                   placeholder="Dear friend, wishing you a season full of warmth, laughter and lovely little surprises…"
//                   className="mt-1 w-full rounded-xl border border-gold/30 bg-cream/50 px-4 py-3 outline-none focus:ring-2 focus:ring-christmas/40 resize-none"
//                 />
//               </label>

//               <button
//                 type="button"
//                 disabled={!canSend}
//                 onClick={handleSend}
//                 className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-christmas text-cream px-6 py-3 font-semibold shadow-lg shadow-christmas/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg"
//               >
//                 <Send size={18} /> Send Letter
//               </button>
//             </div>

//             {/* Live preview with quill */}
//             <div className="relative">
//               <motion.div className="paper rounded-2xl p-7 min-h-[340px] relative overflow-hidden">
//                 <p className="font-hand text-3xl text-forest mb-4">
//                   Dear {receiver.trim() || "friend"},
//                 </p>
//                 <p className="font-hand text-2xl leading-relaxed text-forest/90 whitespace-pre-wrap break-words">
//                   {message.trim() ||
//                     "Your message will appear here as you type…"}
//                 </p>
//                 <p className="font-hand text-2xl text-forest/80 mt-6 text-right">
//                   With love,
//                   <br />
//                   {sender.trim() || "someone special"}
//                 </p>
//                 <span className="absolute top-4 right-5 text-gold/60 text-xs tracking-widest uppercase">
//                   Preview
//                 </span>
//               </motion.div>

//               {/* Quill sits over the right edge of the paper */}
//               <div className="absolute top-10 right-0 h-[260px] w-0">
//                 <Quill isTyping={isTyping} progress={progress} />
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {phase === "folding" && (
//           <motion.div
//             key="folding"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.4 }}
//           >
//             <LetterFolding
//               sender={sender}
//               receiver={receiver}
//               message={message}
//               onDone={handleFoldingDone}
//             />
//           </motion.div>
//         )}

//         {phase === "sent" && (
//           <motion.div
//             key="sent"
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.4 }}
//             className="text-center bg-white/70 backdrop-blur rounded-2xl p-10 border border-gold/25 max-w-xl mx-auto"
//           >
//             <motion.div
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ type: "spring", stiffness: 260, damping: 16 }}
//               className="mx-auto w-16 h-16 rounded-full bg-forest text-cream grid place-items-center mb-4"
//             >
//               <Send size={26} />
//             </motion.div>
//             <h3 className="font-heading font-black text-2xl text-forest">
//               Your letter is on its way!
//             </h3>

//             <p className="mt-2 text-forest/70">
//               Share this link with {receiver.trim() || "them"}
//             </p>

//             <SharePanel url={shareUrl} />

//             <button
//               onClick={reset}
//               className="mt-6 inline-flex items-center gap-2 rounded-full border border-forest/20 px-5 py-2.5 font-semibold text-forest hover:bg-forest/5 transition"
//             >
//               <RotateCcw size={16} /> Write another
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, RotateCcw } from "lucide-react";
import LetterFolding from "./LetterFolding.jsx";
import SharePanel from "./SharePanel.jsx";
import ReadAloudButton from "./ReadAloudButton.jsx";
import SoundControls from "./SoundControls.jsx";
import { buildShareUrl } from "../lib/encoding.js";
import { celebrate } from "./FestiveBackDrop.jsx";

export default function LetterEditor({ theme = "christmas", sound }) {
  const messageLimit = 500;
  const [sender, setSender] = useState("");
  const [receiver, setReceiver] = useState("");
  const [message, setMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [phase, setPhase] = useState("edit");
  const [shareUrl, setShareUrl] = useState("");

  const canSend = sender.trim() && receiver.trim() && message.trim();

  const typingTimer = useRef(null);
  const playTypingBell = () => {
    if (theme === "christmas") sound?.playBell();
  };
  const handleMessageChange = (e) => {
    setMessage(e.target.value.slice(0, messageLimit));
    playTypingBell();
    setIsTyping(true);
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => setIsTyping(false), 600);
  };

  const handleSend = () => {
    if (!canSend) return;
    setPhase("folding");
  };

  const handleFoldingDone = () => {
    const url = buildShareUrl({ sender, receiver, message, theme });
    setShareUrl(url);
    setPhase("sent");
    celebrate(theme);
  };

  const reset = () => {
    setPhase("edit");
    setSender("");
    setReceiver("");
    setMessage("");
    setShareUrl("");
  };

  return (
    <section id="editor" className="season-editor">
      <div className="editor-title">
        <h2 className="font-heading font-black text-3xl sm:text-4xl text-forest">
          Write your letter
        </h2>
        <p className="mt-2 text-forest/70">
          Fill in the details and watch your greeting come to life.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {phase === "edit" && (
          <motion.div
            key="edit"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="editor-layout"
          >
            {/* Form */}
            <div className="editor-form">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-semibold text-forest/80">
                    From
                  </span>
                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => { setSender(e.target.value); playTypingBell(); }}
                    placeholder="Your name"
                    className="mt-1 w-full rounded-xl border border-gold/30 bg-cream/50 px-4 py-2.5 outline-none focus:ring-2 focus:ring-christmas/40"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-forest/80">
                    To
                  </span>
                  <input
                    type="text"
                    value={receiver}
                    onChange={(e) => { setReceiver(e.target.value); playTypingBell(); }}
                    placeholder="Their name"
                    className="mt-1 w-full rounded-xl border border-gold/30 bg-cream/50 px-4 py-2.5 outline-none focus:ring-2 focus:ring-christmas/40"
                  />
                </label>
              </div>

              <label className="block mt-4">
                <span className="text-sm font-semibold text-forest/80">
                  Message
                </span>
                <textarea
                  value={message}
                  onChange={handleMessageChange}
                  maxLength={messageLimit}
                  rows={7}
                  placeholder="Dear friend, wishing you a season full of warmth, laughter and lovely little surprises…"
                  className="mt-1 w-full rounded-xl border border-gold/30 bg-cream/50 px-4 py-3 outline-none focus:ring-2 focus:ring-christmas/40 resize-none"
                />
                <span className="message-counter" aria-live="polite">
                  {message.length} / {messageLimit} characters
                </span>
              </label>

              <button
                type="button"
                disabled={!canSend}
                onClick={handleSend}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-christmas text-cream px-6 py-3 font-semibold shadow-lg shadow-christmas/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg"
              >
                <Send size={18} /> Send Letter
              </button>

              {/* Mobile sound controls */}
              <div className="md:hidden mt-4 flex justify-center">
                <SoundControls sound={sound} />
              </div>
            </div>

            {/* Live preview with seasonal artwork */}
            <div className="relative">
              <motion.div className="editor-preview relative overflow-hidden">
                <motion.img
                  className="preview-bells"
                  src={theme === "newyear" ? "/rocket.png" : "/bells.png"}
                  alt=""
                  aria-hidden="true"
                  animate={{ rotate: isTyping ? [0, -9, 9, 0] : [0, 4, 0] }}
                  transition={{ duration: isTyping ? 0.8 : 2.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <p className="font-hand text-3xl text-forest mb-4">
                  Dear {receiver.trim() || "friend"},
                </p>
                <p className="font-hand text-2xl leading-relaxed text-forest/90 whitespace-pre-wrap break-words">
                  {message.trim() ||
                    "Your message will appear here as you type…"}
                </p>
                <p className="font-hand text-2xl text-forest/80 mt-6 text-right">
                  With love,
                  <br />
                  {sender.trim() || "someone special"}
                </p>
                <span className="absolute top-4 right-5 text-gold/60 text-xs tracking-widest uppercase">
                  Preview
                </span>
              </motion.div>

            </div>
          </motion.div>
        )}

        {phase === "folding" && (
          <motion.div
            key="folding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <LetterFolding
              sender={sender}
              receiver={receiver}
              message={message}
              onDone={handleFoldingDone}
            />
          </motion.div>
        )}

        {phase === "sent" && (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="editor-success text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="mx-auto w-16 h-16 rounded-full bg-forest text-cream grid place-items-center mb-4"
            >
              <Send size={26} />
            </motion.div>
            <h3 className="font-heading font-black text-2xl text-forest">
              Your letter is on its way!
            </h3>
            <p className="mt-2 text-forest/70">
              Share this link with {receiver.trim() || "them"} — they’ll get a
              sealed envelope that opens with a tap.
            </p>

            <SharePanel url={shareUrl} />

            <div className="mt-4 flex justify-center">
              <ReadAloudButton
                text={`Dear ${receiver}. ${message}. With love, ${sender}.`}
              />
            </div>

            <button
              onClick={reset}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-forest/20 px-5 py-2.5 font-semibold text-forest hover:bg-forest/5 transition"
            >
              <RotateCcw size={16} /> Write another
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
