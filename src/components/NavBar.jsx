// import { Mail } from "lucide-react";

// export default function Navbar() {
//   return (
//     <header className="sticky top-0 z-30 backdrop-blur bg-cream/80 border-b border-gold/20">
//       <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
//         <a href="#top" className="flex items-center gap-2 group">
//           <span className="grid place-items-center w-9 h-9 rounded-full bg-christmas text-cream shadow-md group-hover:rotate-6 transition-transform">
//             <Mail size={18} />
//           </span>
//           <span className="font-heading font-bold text-lg tracking-tight text-forest">
//             Christmas <span className="text-christmas">Mail</span>
//           </span>
//         </a>
//         <a
//           href="#editor"
//           className="hidden sm:inline-flex items-center gap-2 rounded-full bg-forest text-cream px-5 py-2 text-sm font-semibold hover:bg-forest/90 transition"
//         >
//           Write a Letter
//         </a>
//       </nav>
//     </header>
//   );
// }

import { Mail } from "lucide-react";
import ThemeToggle from "./ThemeToggle.jsx";
import SoundControls from "./SoundControls.jsx";

export default function Navbar({ theme, onThemeChange }) {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-cream/80 border-b border-gold/20">
      <nav className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 py-3">
        <a href="#top" className="flex items-center gap-2 group shrink-0">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-christmas text-cream shadow-md group-hover:rotate-6 transition-transform">
            <Mail size={18} />
          </span>
          <span className="font-heading font-bold text-lg tracking-tight text-forest hidden sm:inline">
            Christmas <span className="text-christmas">Mail</span>
          </span>
        </a>

        <div className="flex items-center gap-2 flex-wrap justify-end">
          <ThemeToggle theme={theme} onChange={onThemeChange} />
          <div className="hidden md:block">
            <SoundControls />
          </div>
          <a
            href="#editor"
            className="inline-flex items-center gap-2 rounded-full bg-forest text-cream px-4 py-2 text-sm font-semibold hover:bg-forest/90 transition"
          >
            Write
          </a>
        </div>
      </nav>
    </header>
  );
}
