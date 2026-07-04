import Reveal from "./Reveal.jsx";
import { typeIcon } from "./Icons.jsx";
import { CATEGORIES } from "../data.js";

export default function Categories({ onGoToCategory }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <Reveal>
        <p className="font-mono-tag text-xs text-zinc-500 uppercase tracking-widest mb-3">Shop by category</p>
        <h2 className="font-display text-4xl sm:text-5xl mb-12">FIND YOUR LANE</h2>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORIES.map((c, i) => (
          <Reveal key={c.name} delay={i * 80}>
            <button
              onClick={() => onGoToCategory(c.name === "Limited Drops" ? "All" : c.name)}
              className="group w-full text-left bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 rounded-3xl p-6 h-56 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              {typeIcon(c.type, "w-9 h-9 text-zinc-500 group-hover:text-white transition-colors duration-300")}
              <div>
                <h3 className="font-display text-xl mb-1">{c.name}</h3>
                <p className="text-sm text-zinc-500">{c.blurb}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
