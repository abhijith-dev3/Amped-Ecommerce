import { Truck, ShieldCheck, RotateCcw, Zap } from "lucide-react";
import Reveal from "./Reveal.jsx";

const STATS = [
  { n: "48hr", l: "Design to prototype" },
  { n: "12K+", l: "Athlete testers" },
  { n: "0", l: "Dead stock" },
];

const PERKS = [
  { Icon: Truck, text: "Free 2-day shipping" },
  { Icon: ShieldCheck, text: "2-year build warranty" },
  { Icon: RotateCcw, text: "30-day free returns" },
  { Icon: Zap, text: "Restock alerts by text" },
];

export default function BrandStory() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-28 grid md:grid-cols-2 gap-14 items-center">
      <Reveal>
        <p className="font-mono-tag text-xs text-zinc-500 uppercase tracking-widest mb-3">Why amped</p>
        <h2 className="font-display text-4xl sm:text-5xl mb-6 leading-tight">
          DESIGNED ON THE TRACK,
          <br />
          NOT AT A DESK
        </h2>
        <p className="text-zinc-400 text-lg mb-8 max-w-lg">
          Every AMPED piece is tested by the athletes who inspired it before it ever reaches a shelf. No filler
          collections, no seasonal padding — just the gear that survives contact with real movement.
        </p>
        <div className="grid grid-cols-3 gap-6">
          {STATS.map((s) => (
            <div key={s.l}>
              <p className="font-display text-3xl text-brand-orange">{s.n}</p>
              <p className="text-sm text-zinc-500 mt-1">{s.l}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal delay={120}>
        <div className="grid grid-cols-2 gap-4">
          {PERKS.map(({ Icon, text }, i) => (
            <div
              key={text}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-40 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
            >
              <Icon className={`w-7 h-7 ${i % 2 === 0 ? "text-brand-blue" : "text-brand-orange"}`} />
              <p className="text-sm text-zinc-400">{text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
