import { Shirt, ShoppingBag, Watch } from "lucide-react";

export function ShoeMark({ className = "", stripeColor = "#FF4B1F" }) {
  return (
    <svg viewBox="0 0 220 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 88C12 88 18 62 44 52C60 46 66 34 82 30C100 25 112 34 130 40C150 47 168 44 186 56C200 65 208 76 208 88C208 96 200 100 190 100H24C16 100 12 94 12 88Z"
        fill="currentColor"
        opacity="0.14"
      />
      <path
        d="M18 90C18 90 24 66 48 56C63 50 68 38 84 34C101 29 113 38 130 44C149 51 166 48 183 59C196 67 203 77 203 88"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M18 90H203C203 97 197 102 189 102H32C24 102 18 97 18 90Z" fill="currentColor" />
      <path d="M62 46L100 66" stroke={stripeColor} strokeWidth="7" strokeLinecap="round" />
      <path d="M78 38L118 60" stroke={stripeColor} strokeWidth="7" strokeLinecap="round" opacity="0.6" />
      <circle cx="90" cy="32" r="2.5" fill="currentColor" />
      <circle cx="100" cy="29" r="2.5" fill="currentColor" />
      <circle cx="110" cy="28" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function typeIcon(type, className) {
  switch (type) {
    case "shirt":
      return <Shirt className={className} />;
    case "bag":
      return <ShoppingBag className={className} />;
    case "watch":
      return <Watch className={className} />;
    default:
      return <ShoeMark className={className} />;
  }
}
