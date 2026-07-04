export const PRODUCTS = [
  { id: 1, name: "Volt Runner", category: "Footwear", price: 148, oldPrice: null, tag: "NEW", accent: "orange", type: "shoe" },
  { id: 2, name: "Momentum Trainer", category: "Footwear", price: 132, oldPrice: 165, tag: "SALE", accent: "blue", type: "shoe" },
  { id: 3, name: "Kinetic Hoodie", category: "Apparel", price: 78, oldPrice: null, tag: "BEST SELLER", accent: "blue", type: "shirt" },
  { id: 4, name: "Circuit Tee", category: "Apparel", price: 38, oldPrice: null, tag: null, accent: "orange", type: "shirt" },
  { id: 5, name: "Flux Jacket", category: "Apparel", price: 168, oldPrice: null, tag: "NEW", accent: "orange", type: "shirt" },
  { id: 6, name: "Pulse Backpack", category: "Accessories", price: 96, oldPrice: null, tag: null, accent: "blue", type: "bag" },
  { id: 7, name: "Surge Cap", category: "Accessories", price: 32, oldPrice: null, tag: null, accent: "orange", type: "bag" },
  { id: 8, name: "Static Watch", category: "Accessories", price: 210, oldPrice: 260, tag: "SALE", accent: "blue", type: "watch" },
];

export const CATEGORIES = [
  { name: "Footwear", blurb: "Built for the drop, engineered for the sprint.", type: "shoe" },
  { name: "Apparel", blurb: "Layers that move as fast as you do.", type: "shirt" },
  { name: "Accessories", blurb: "The small details that finish the fit.", type: "bag" },
  { name: "Limited Drops", blurb: "Here today, gone by tomorrow's restock.", type: "watch" },
];

export const TESTIMONIALS = [
  { name: "Jordan M.", role: "Chicago, IL", quote: "The Volt Runners sold out in an hour and I get why — they showed up in two days and fit exactly like the size guide said.", rating: 5 },
  { name: "Priya K.", role: "Austin, TX", quote: "Every piece feels like it was actually designed by someone who runs, not just a catalog photographer.", rating: 5 },
  { name: "Diego R.", role: "Brooklyn, NY", quote: "Customer support swapped my size same-day, no back and forth. That's rare for a brand this fast-moving.", rating: 4 },
];

export const accentHex = (a) => (a === "orange" ? "#FF4B1F" : "#3D6BFF");
