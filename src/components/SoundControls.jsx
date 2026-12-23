import { Music, VolumeX, Bell } from "lucide-react";

export default function SoundControls({ sound }) {
  const { musicOn, toggleMusic, playBell, hasMusic } = sound;

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={toggleMusic}
        title={
          hasMusic
            ? musicOn
              ? "Pause music"
              : "Play music"
            : "Music asset not configured"
        }
        className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 px-3 py-1.5 text-sm font-semibold text-forest hover:bg-forest/5 transition"
        aria-pressed={musicOn}
      >
        {musicOn ? <Music size={16} /> : <VolumeX size={16} />}
        {musicOn ? "Music on" : "Music off"}
      </button>
      <button
        onClick={playBell}
        title="Test bell"
        className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 px-3 py-1.5 text-sm font-semibold text-forest hover:bg-forest/5 transition"
      >
        <Bell size={16} /> Bell
      </button>
    </div>
  );
}
