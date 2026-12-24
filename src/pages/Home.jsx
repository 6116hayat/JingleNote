import { useState } from "react";
import Navbar from "../components/NavBar.jsx";
import Hero from "../components/Hero.jsx";
import LetterEditor from "../components/LetterEditor.jsx";
import Footer from "../components/Footer.jsx";
import FestiveBackdrop from "../components/FestiveBackDrop.jsx";
import { useSound } from "../lib/useSound.js";

export default function Home({ visitCounter }) {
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
        <Hero theme={theme} visitCounter={visitCounter} />
        <section id="how" className="how-section">
          <div className="how-grid">
            {[
              ["Write", "Type a personal greeting for someone special."],
              ["Seal", "Your letter folds into an envelope with a wax seal."],
              ["Send", "Share a link — they open it and feel the magic."],
            ].map(([title, text], i) => (
              <article key={title} className="how-card">
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <LetterEditor theme={theme} sound={sound} />
      </main>
      <Footer />
    </div>
  );
}
