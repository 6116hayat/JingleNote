import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, MessageCircle } from "lucide-react";

export default function SharePanel({ url }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback for older browsers
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const whatsapp = () => {
    const text = encodeURIComponent(
      "I sent you a little Christmas magic 🎄 Open it here:",
    );
    const share = encodeURIComponent(url);
    window.open(`https://wa.me/?text=${text}%20${share}`, "_blank", "noopener");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-6 w-full max-w-sm mx-auto"
    >
      <div className="bg-cream/70 border border-gold/30 rounded-xl p-2 flex items-center gap-2">
        <input
          readOnly
          value={url}
          onFocus={(e) => e.target.select()}
          className="min-w-0 max-w-[210px] flex-1 bg-transparent text-xs text-forest/80 outline-none truncate"
        />
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-lg bg-forest text-cream px-3 py-2 text-sm font-semibold hover:bg-forest/90 transition"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <button
        onClick={whatsapp}
        className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3 font-semibold shadow-md hover:-translate-y-0.5 hover:shadow-lg transition"
      >
        <MessageCircle size={18} /> Share on WhatsApp
      </button>

      {copied && (
        <p className="mt-2 text-center text-sm text-forest/70">
          Link copied — send it to someone special ✨
        </p>
      )}
    </motion.div>
  );
}
