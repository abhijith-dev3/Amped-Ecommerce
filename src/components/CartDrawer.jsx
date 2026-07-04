import { X, ShoppingBag, Plus, Minus } from "lucide-react";
import { typeIcon } from "./Icons.jsx";

export default function CartDrawer({ open, onClose, cart, onUpdateQty }) {
  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const cartTotal = cart.reduce((n, i) => n + i.qty * i.price, 0);

  return (
    <div className={`fixed inset-0 z-50 transition-all duration-300 ${open ? "visible" : "invisible"}`}>
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${open ? "opacity-60" : "opacity-0"}`}
        onClick={onClose}
      />
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-zinc-950 border-l border-zinc-800 flex flex-col transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <h3 className="font-display text-2xl">YOUR BAG ({cartCount})</h3>
          <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 gap-3">
              <ShoppingBag className="w-10 h-10" />
              <p>Your bag is empty. Go find something worth the sprint.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 items-center animate-fadeSlide">
                <div className="w-16 h-16 rounded-xl bg-zinc-900 flex items-center justify-center shrink-0">
                  {typeIcon(item.type, "w-8 h-8 text-zinc-400")}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{item.name}</p>
                  <p className="font-mono-tag text-xs text-zinc-500">${item.price}</p>
                </div>
                <div className="flex items-center gap-2 border border-zinc-800 rounded-full px-2 py-1">
                  <button onClick={() => onUpdateQty(item.id, -1)} className="p-1 hover:text-white text-zinc-400">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm w-4 text-center">{item.qty}</span>
                  <button onClick={() => onUpdateQty(item.id, 1)} className="p-1 hover:text-white text-zinc-400">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-zinc-800 space-y-4">
            <div className="flex justify-between text-sm text-zinc-400">
              <span>Subtotal</span>
              <span className="font-mono-tag text-zinc-50">${cartTotal}</span>
            </div>
            <button className="w-full py-4 rounded-full font-semibold text-zinc-950 bg-brand-orange hover:scale-[1.02] transition-transform duration-200">
              Checkout · ${cartTotal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
