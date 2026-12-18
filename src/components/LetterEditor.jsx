import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

export default function LetterEditor() {
  const [sender, setSender] = useState("");
  const [receiver, setReceiver] = useState("");
  const [message, setMessage] = useState("");

  const canSend = sender.trim() && receiver.trim() && message.trim();

  const handleSend = () => {
    // Phase 2 will wire up the fold → seal → fly animation here.
    console.log("Send clicked", { sender, receiver, message });
  };

  return (
    <section id="editor" className="max-w-6xl mx-auto px-5 py-16">
      <div className="text-center mb-10">
        <h2 className="font-heading font-black text-3xl sm:text-4xl text-forest">
          Write your letter
        </h2>
        <p className="mt-2 text-forest/70">
          Fill in the details and watch your greeting come to life.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white/70 backdrop-blur rounded-2xl p-6 border border-gold/25 shadow-sm"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-semibold text-forest/80">From</span>
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-xl border border-gold/30 bg-cream/50 px-4 py-2.5 outline-none focus:ring-2 focus:ring-christmas/40"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-forest/80">To</span>
              <input
                type="text"
                value={receiver}
                onChange={(e) => setReceiver(e.target.value)}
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
              onChange={(e) => setMessage(e.target.value)}
              rows={7}
              placeholder="Dear friend, wishing you a season full of warmth, laughter and lovely little surprises…"
              className="mt-1 w-full rounded-xl border border-gold/30 bg-cream/50 px-4 py-3 outline-none focus:ring-2 focus:ring-christmas/40 resize-none"
            />
          </label>

          <button
            type="button"
            disabled={!canSend}
            onClick={handleSend}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-christmas text-cream px-6 py-3 font-semibold shadow-lg shadow-christmas/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg"
          >
            <Send size={18} /> Send Letter
          </button>
        </motion.div>

        {/* Live preview */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="paper rounded-2xl p-7 min-h-[340px] relative"
        >
          <p className="font-hand text-3xl text-forest mb-4">
            Dear {receiver.trim() || "friend"},
          </p>
          <p className="font-hand text-2xl leading-relaxed text-forest/90 whitespace-pre-wrap break-words">
            {message.trim() || "Your message will appear here as you type…"}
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
    </section>
  );
}
