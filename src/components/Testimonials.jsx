import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { TESTIMONIALS } from "../data.js";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-zinc-900 border-y border-zinc-800 py-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <Reveal>
          <p className="font-mono-tag text-xs text-zinc-500 uppercase tracking-widest mb-8">What runners say</p>
        </Reveal>
        <div className="relative min-h-[220px] flex items-center justify-center">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500 ${
                i === idx ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 text-brand-orange" fill={s < t.rating ? "#FF4B1F" : "none"} />
                ))}
              </div>
              <p className="text-xl sm:text-2xl font-display leading-snug mb-6 max-w-2xl">"{t.quote}"</p>
              <p className="text-zinc-500 text-sm">
                {t.name} · {t.role}
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={() => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            className="p-2 rounded-full border border-zinc-700 hover:border-zinc-400 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? "w-6 bg-zinc-50" : "w-1.5 bg-zinc-700"}`}
            />
          ))}
          <button
            onClick={() => setIdx((i) => (i + 1) % TESTIMONIALS.length)}
            className="p-2 rounded-full border border-zinc-700 hover:border-zinc-400 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
