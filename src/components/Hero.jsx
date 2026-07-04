import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { ShoeMark } from "./Icons.jsx";

export default function Hero({ onShopNow }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [target] = useState(() => Date.now() + 1000 * 60 * 60 * 33 + 1000 * 60 * 12);
  const [timeLeft, setTimeLeft] = useState(target - Date.now());

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(id);
  }, [target]);

  const fmt = (ms) => {
    const s = Math.floor(ms / 1000);
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  return (
    <section
      className="relative pt-40 pb-28 md:pt-48 md:pb-36 overflow-hidden"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 0 100%)" }}
      onMouseMove={(e) => {
        const { innerWidth, innerHeight } = window;
        setParallax({ x: (e.clientX / innerWidth - 0.5) * 20, y: (e.clientY / innerHeight - 0.5) * 20 });
      }}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-950" />
      <div
        className="absolute -top-24 -right-24 w-[32rem] h-[32rem] rounded-full opacity-20 blur-3xl -z-10"
        style={{ background: "radial-gradient(circle, #3D6BFF, transparent 70%)" }}
      />
      <div
        className="absolute -bottom-32 -left-16 w-96 h-96 rounded-full opacity-20 blur-3xl -z-10"
        style={{ background: "radial-gradient(circle, #FF4B1F, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 font-mono-tag text-xs px-3 py-1 rounded-full border border-zinc-700 text-zinc-400 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
            SPRING DROP 04 · LIVE NOW
          </div>
          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.9] mb-6">
            MOVEMENT
            <br />
            IS THE
            <br />
            <span className="text-brand-orange">MESSAGE</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-md mb-8">
            Footwear and apparel engineered for people who don't stand still. Limited runs, restocked never.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onShopNow}
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold text-zinc-950 bg-brand-orange transition-transform duration-200 hover:scale-105"
            >
              Shop New Drops
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button className="px-7 py-4 rounded-full font-semibold border border-zinc-700 hover:border-zinc-400 transition-colors duration-200">
              Our Story
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="animate-float" style={{ transform: `translate(${parallax.x}px, ${parallax.y}px)` }}>
            <ShoeMark className="w-full max-w-lg text-zinc-100" stripeColor="#FF4B1F" />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0 bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 shadow-xl">
            <p className="font-mono-tag text-[10px] text-zinc-500 mb-1 uppercase tracking-widest">Drop ends in</p>
            <p className="font-mono-tag text-2xl tabular-nums text-brand-blue">{fmt(timeLeft)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
