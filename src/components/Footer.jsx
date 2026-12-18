export default function Footer() {
  return (
    <footer className="mt-10 border-t border-gold/20">
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-forest/60">
        <p>
          © {new Date().getFullYear()} Christmas Mail — a little magic,
          delivered.
        </p>
        <p className="font-hand text-lg text-forest/70">
          Made with warmth &amp; a quill
        </p>
      </div>
    </footer>
  );
}
