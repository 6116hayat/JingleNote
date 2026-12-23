// import Navbar from "../components/Navbar.jsx";
// import Hero from "../components/Hero.jsx";
// import LetterEditor from "../components/LetterEditor.jsx";
// import Footer from "../components/Footer.jsx";

// export default function Home() {
//   return (
//     <div>
//       <Navbar />
//       <main>
//         <Hero />

//         {/* "How it works" anchor target for the Hero secondary CTA */}
//         <section id="how" className="max-w-6xl mx-auto px-5 py-10">
//           <div className="grid sm:grid-cols-3 gap-5">
//             {[
//               ["Write", "Type a personal greeting for someone special."],
//               ["Seal", "Your letter folds into an envelope with a wax seal."],
//               ["Send", "Share a link — they open it and feel the magic."],
//             ].map(([title, text], i) => (
//               <div
//                 key={title}
//                 className="rounded-2xl bg-white/60 border border-gold/20 p-5"
//               >
//                 <span className="text-christmas font-heading font-black text-2xl">
//                   0{i + 1}
//                 </span>
//                 <h3 className="font-heading font-bold text-lg mt-1 text-forest">
//                   {title}
//                 </h3>
//                 <p className="text-sm text-forest/70 mt-1">{text}</p>
//               </div>
//             ))}
//           </div>
//         </section>

//         <LetterEditor />
//       </main>
//       <Footer />
//     </div>
//   );
// }

import { useState } from "react";
import Navbar from "../components/NavBar.jsx";
import Hero from "../components/Hero.jsx";
import LetterEditor from "../components/LetterEditor.jsx";
import Footer from "../components/Footer.jsx";
import FestiveBackdrop from "../components/FestiveBackDrop.jsx";
import { useSound } from "../lib/useSound.js";

export default function Home() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("jingle-note-theme");
    return savedTheme === "newyear" ? "newyear" : "christmas";
  });
  const sound = useSound(theme);

  const handleThemeChange = (nextTheme) => {
    window.localStorage.setItem("jingle-note-theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <div className={`app-shell theme-${theme}`} data-theme={theme}>
      <FestiveBackdrop theme={theme} />
      <Navbar theme={theme} onThemeChange={handleThemeChange} sound={sound} />
      <main>
        <Hero theme={theme} />
        <section id="how" className="how-section">
          <div className="how-grid">
            {[
              ["Write", "Type a personal greeting for someone special."],
              ["Seal", "Your letter folds into an envelope with a wax seal."],
              ["Send", "Share a link — they open it and feel the magic."],
            ].map(([title, text], i) => (
              <article key={title} className="how-card"><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>
        <LetterEditor theme={theme} sound={sound} />
      </main>
      <Footer />
    </div>
  );
}
