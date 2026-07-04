import { useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Categories from "./components/Categories.jsx";
import Products from "./components/Products.jsx";
import BrandStory from "./components/BrandStory.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const productsRef = useRef(null);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { ...product, qty: 1 }];
    });
    setBadgePulse(true);
    setTimeout(() => setBadgePulse(false), 500);
    setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0));
  };

  const goToProducts = (cat) => {
    setActiveCategory(cat);
    productsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const cartCount = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-brand-orange selection:text-white">
      <Navbar cartCount={cartCount} badgePulse={badgePulse} onOpenCart={() => setCartOpen(true)} onGoToCategory={goToProducts} />
      <Hero onShopNow={() => goToProducts("All")} />
      <Marquee />
      <Categories onGoToCategory={goToProducts} />
      <Products ref={productsRef} activeCategory={activeCategory} setActiveCategory={setActiveCategory} onAddToCart={addToCart} />
      <BrandStory />
      <Testimonials />
      <Newsletter />
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} onUpdateQty={updateQty} />
    </div>
  );
}
