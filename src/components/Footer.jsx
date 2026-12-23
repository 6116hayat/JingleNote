export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <p>© {new Date().getFullYear()} Jingle Note. All rights reserved.</p>
        <p className="footer-credit">Made with <span className="blinking-heart" aria-label="love">♥</span> by hyt</p>
      </div>
    </footer>
  );
}
