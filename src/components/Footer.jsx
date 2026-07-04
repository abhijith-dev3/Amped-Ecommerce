import { Camera, AtSign, Globe, Mail, Zap } from "lucide-react";

const COLUMNS = [
  { h: "Shop", links: ["New Drops", "Footwear", "Apparel", "Accessories"] },
  { h: "Company", links: ["About", "Careers", "Press"] },
  { h: "Help", links: ["Shipping", "Returns", "FAQ", "Contact"] },
];

export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-brand-orange" fill="#FF4B1F" />
            <span className="font-display text-xl">AMPED</span>
          </div>
          <p className="text-sm text-zinc-500 max-w-xs">
            Gear engineered for movement. Designed on the track, shipped to your door.
          </p>
          <div className="flex gap-3 mt-5">
            {[Camera, AtSign, Globe].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="p-2 rounded-full border border-zinc-800 hover:border-zinc-500 hover:text-white text-zinc-500 transition-colors duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.h}>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-widest text-zinc-400">{col.h}</h4>
            <ul className="space-y-3">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-zinc-500 hover:text-white transition-colors duration-200">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-zinc-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
        <p>© 2026 AMPED Studios. All rights reserved.</p>
        <p className="flex items-center gap-1">
          <Mail className="w-3.5 h-3.5" /> hello@amped-demo.com
        </p>
      </div>
    </footer>
  );
}
