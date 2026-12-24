import { motion } from "framer-motion";
import { Eye, PenLine } from "lucide-react";

export default function Hero({ theme = "christmas", visitCounter }) {
  const isChristmas = theme === "christmas";
  const season = isChristmas ? "Christmas" : "New Year";
  const counterLabel = visitCounter?.status === "ready"
    ? `${visitCounter.value.toLocaleString()} Cards Delivered`
    : visitCounter?.status === "error"
      ? "Cards Delivered unavailable"
      : "Loading Cards Delivered…";

  const socialProof = (className) => (
    <p className={`hero-social-proof ${className}`} aria-live="polite">
      <Eye size={17} strokeWidth={1.8} aria-hidden="true" />
      <span>{counterLabel}</span>
    </p>
  );

  return <section id="top" className="hero-section">
    <div className="hero-inner">
      <h1 className={`hero-word ${isChristmas ? "christmas-word" : "newyear-word"}`}>{isChristmas ? "Christmas" : "New Year"}</h1>
      <motion.div className="hero-copy" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.55}}>
        <p className="hero-kicker">A little holiday magic,<br/>written just for them.</p>
        <p className="hero-description">Turn a heartfelt {season} wish into a letter, seal it in an envelope, and send it through a shareable link. No stamps required.</p>
        <div className="hero-buttons"><a className="button button-light" href="#editor"><PenLine size={16}/> Write a wish</a><a className="button button-outline" href="#how">How it works</a></div>
        {socialProof("hero-social-proof-mobile")}
      </motion.div>
      <motion.div className="hero-art" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.7}}>
        <img className="season-art" src={isChristmas ? "/mainXmas.png" : "/mainFirework.png"} alt="" />
        {!isChristmas && <><img className="side-firework firework-left" src="/secondFirework.png" alt=""/><img className="side-firework firework-right" src="/thirdFireWork.png" alt=""/></>}
      </motion.div>
      <div className="hero-aside"><h2>Make their season<br/>feel a little brighter.</h2><p>Write a personal note, watch it fold and seal, then share the surprise with someone you love.</p><a href="#editor" className="aside-link">Create your {season} letter <span aria-hidden="true">→</span></a>{socialProof("hero-social-proof-desktop")}</div>
    </div>
    {isChristmas && <img className="snow-border" src="/snowBorder.png" alt=""/>}
  </section>;
}
