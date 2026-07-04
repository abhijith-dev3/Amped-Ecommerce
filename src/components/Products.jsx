import { forwardRef, useMemo } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { typeIcon } from "./Icons.jsx";
import { PRODUCTS, accentHex } from "../data.js";

const FILTERS = ["All", "Footwear", "Apparel", "Accessories"];

const Products = forwardRef(function Products({ activeCategory, setActiveCategory, onAddToCart }, ref) {
  const filteredProducts = useMemo(
    () => (activeCategory === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCategory)),
    [activeCategory]
  );

  return (
    <section ref={ref} className="max-w-7xl mx-auto px-6 py-12 scroll-mt-24">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-tag text-xs text-zinc-500 uppercase tracking-widest mb-3">The lineup</p>
            <h2 className="font-display text-4xl sm:text-5xl">
              {activeCategory === "All" ? "ALL PRODUCTS" : activeCategory.toUpperCase()}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  activeCategory === c
                    ? "bg-zinc-50 text-zinc-950"
                    : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 70}>
            <div className="group relative bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-zinc-600 transition-colors duration-300">
              {p.tag && (
                <span
                  className="absolute top-4 left-4 z-10 font-mono-tag text-[10px] px-2 py-1 rounded-full text-zinc-950 font-bold"
                  style={{ backgroundColor: p.tag === "SALE" ? "#C8FF4D" : "#FF4B1F" }}
                >
                  {p.tag}
                </span>
              )}
              <div className="relative h-48 flex items-center justify-center bg-zinc-950/40 overflow-hidden">
                {typeIcon(p.type, "w-24 h-24 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6")}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  style={{ backgroundColor: accentHex(p.accent) }}
                />
                <div className="absolute bottom-0 inset-x-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button
                    onClick={() => onAddToCart(p)}
                    className="w-full py-3 flex items-center justify-center gap-2 font-semibold text-sm text-zinc-950"
                    style={{ backgroundColor: accentHex(p.accent) }}
                  >
                    <Plus className="w-4 h-4" /> Quick Add
                  </button>
                </div>
              </div>
              <div className="p-5">
                <p className="font-mono-tag text-[10px] text-zinc-500 uppercase tracking-widest mb-1">{p.category}</p>
                <h3 className="font-semibold text-lg mb-2">{p.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="font-mono-tag text-base">${p.price}</span>
                  {p.oldPrice && <span className="font-mono-tag text-sm text-zinc-500 line-through">${p.oldPrice}</span>}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
});

export default Products;
