import { Volume2, Square } from "lucide-react";
import { useSpeech } from "../lib/useSpeech.js";

export default function ReadAloudButton({ text }) {
  const { speak, stop, speaking, supported } = useSpeech();

  if (!supported) return null;

  return (
    <button
      onClick={() => (speaking ? stop() : speak(text))}
      className="inline-flex items-center gap-2 rounded-full border border-forest/20 px-4 py-2 text-sm font-semibold text-forest hover:bg-forest/5 transition"
    >
      {speaking ? <Square size={16} /> : <Volume2 size={16} />}
      {speaking ? "Stop reading" : "Read message"}
    </button>
  );
}
