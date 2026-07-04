import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag, Zap } from "lucide-react";

export default function Navbar({ cartCount, badgePulse, onOpenCart, onGoToCategory }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Footwear", "Apparel", "Accessories"];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800 py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-6 h-6 text-brand-orange" fill="#FF4B1F" />
          <span className="font-display text-2xl tracking-wide">AMPED</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-300">
          {links.map((c) => (
            <button
              key={c}
              onClick={() => onGoToCategory(c)}
              className="hover:text-white transition-colors duration-200 relative group"
            >
              {c}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button onClick={() => onGoToCategory("All")} className="hover:text-white transition-colors duration-200">
            All Drops
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={onOpenCart}
            className="relative p-2 hover:bg-zinc-800 rounded-full transition-colors duration-200"
            aria-label="Open cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span
                className={`absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-bold text-zinc-950 bg-brand-orange ${
                  badgePulse ? "animate-pop" : ""
                }`}
              >
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-60 mt-4" : "max-h-0"}`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 pb-4 text-zinc-300">
          {[...links, "All"].map((c) => (
            <button
              key={c}
              onClick={() => {
                onGoToCategory(c);
                setMenuOpen(false);
              }}
              className="text-left text-lg"
            >
              {c === "All" ? "All Drops" : c}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
