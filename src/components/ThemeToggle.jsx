import { THEMES } from "../lib/theme.js";

export default function ThemeToggle({ theme, onChange }) {
  return (
    <div className="inline-flex rounded-full border border-forest/20 overflow-hidden text-sm font-semibold">
      {Object.values(THEMES).map((t) => {
        const active = t.id === theme;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`px-4 py-1.5 transition ${
              active
                ? "bg-christmas text-cream"
                : "text-forest/70 hover:bg-forest/5"
            }`}
            aria-pressed={active}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
