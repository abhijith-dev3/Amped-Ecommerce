import { Zap } from "lucide-react";

const MESSAGES = [
  "FREE SHIPPING OVER $75",
  "LIMITED RUN · RESTOCKED NEVER",
  "NEW DROP EVERY FRIDAY",
  "EASY 30-DAY RETURNS",
];

export default function Marquee() {
  return (
    <div className="bg-zinc-50 text-zinc-950 py-3 overflow-hidden whitespace-nowrap select-none">
      <div className="inline-flex animate-marquee">
        {[...Array(2)].map((_, rep) => (
          <div key={rep} className="inline-flex items-center">
            {MESSAGES.map((t, i) => (
              <span key={i} className="font-display text-lg mx-6 inline-flex items-center gap-6">
                {t} <Zap className="w-4 h-4 text-brand-orange" fill="#FF4B1F" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
