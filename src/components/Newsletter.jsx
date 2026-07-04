import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "./Reveal.jsx";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section className="relative py-24 overflow-hidden" style={{ clipPath: "polygon(0 8%, 100% 0, 100% 100%, 0 100%)" }}>
      <div className="absolute inset-0 -z-10" style={{ background: "linear-gradient(135deg, #FF4B1F, #3D6BFF)" }} />
      <div className="max-w-3xl mx-auto px-6 text-center text-zinc-950">
        <Reveal>
          <h2 className="font-display text-4xl sm:text-5xl mb-4">NEVER MISS A DROP</h2>
          <p className="text-zinc-900/80 mb-8 max-w-md mx-auto">
            Get restock alerts and early access, straight to your inbox. No spam, just drops.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="flex-1 px-5 py-4 rounded-full bg-zinc-50/90 placeholder-zinc-500 text-zinc-900 outline-none focus:ring-2 focus:ring-zinc-950/30"
            />
            <button
              type="submit"
              className="px-6 py-4 rounded-full bg-zinc-950 text-zinc-50 font-semibold flex items-center justify-center gap-2 hover:scale-105 transition-transform duration-200"
            >
              {sent ? (
                <>
                  <Check className="w-4 h-4" /> Subscribed
                </>
              ) : (
                <>
                  Notify Me <ArrowUpRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
          {sent && <p className="mt-3 text-sm text-zinc-900/70 animate-fadeSlide">You're on the list. See you at the next drop.</p>}
        </Reveal>
      </div>
    </section>
  );
}
