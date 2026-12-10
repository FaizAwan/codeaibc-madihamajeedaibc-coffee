// Menu data for the coffee shop.
// Each item has an image path (inline SVG data URL) used by productCard() in app.js.

const coffeeSvg = (bg, fg, label) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
      <rect width="400" height="300" fill="${bg}"/>
      <ellipse cx="200" cy="240" rx="120" ry="18" fill="${fg}" opacity="0.25"/>
      <path d="M130 120 h120 v90 a40 40 0 0 1 -40 40 h-40 a40 40 0 0 1 -40 -40 z" fill="${fg}"/>
      <path d="M250 140 h18 a22 22 0 0 1 0 44 h-18" fill="none" stroke="${fg}" stroke-width="12"/>
      <path d="M160 100 q-12 -16 0 -32 q12 -16 0 -32" fill="none" stroke="${fg}" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
      <path d="M190 100 q-12 -16 0 -32 q12 -16 0 -32" fill="none" stroke="${fg}" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
      <text x="200" y="285" font-family="Arial, sans-serif" font-size="18" text-anchor="middle" fill="${fg}">${label}</text>
    </svg>`
  );

const menu = [
  {
    id: 1,
    name: "Espresso",
    category: "Hot Coffee",
    price: 2.5,
    description: "A bold, concentrated shot of freshly ground espresso.",
    image: coffeeSvg("#f5e6d3", "#6b3e26", "Espresso"),
    imageAlt: "Espresso shot in a small white cup"
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Hot Coffee",
    price: 3.75,
    description: "Equal parts espresso, steamed milk and velvety foam.",
    image: coffeeSvg("#fbf1e4", "#8a5a3c", "Cappuccino"),
    imageAlt: "Cappuccino with foamy milk top"
  },
  {
    id: 3,
    name: "Caffe Latte",
    category: "Hot Coffee",
    price: 4.0,
    description: "Smooth espresso blended with plenty of steamed milk.",
    image: coffeeSvg("#f3e9dc", "#a06f4c", "Latte"),
    imageAlt: "Caffe latte in a tall glass"
  },
  {
    id: 4,
    name: "Iced Americano",
    category: "Iced Coffee",
    price: 3.25,
    description: "Espresso poured over ice and cool water, crisp and refreshing.",
    image: coffeeSvg("#dfeef2", "#3f6b78", "Iced Americano"),
    imageAlt: "Iced americano in a clear glass"
  },
  {
    id: 5,
    name: "Caramel Macchiato",
    category: "Specialty",
    price: 4.5,
    description: "Vanilla syrup, milk, espresso and a caramel drizzle on top.",
    image: coffeeSvg("#f7e7cf", "#b8762f", "Macchiato"),
    imageAlt: "Caramel macchiato with caramel drizzle"
  },
  {
    id: 6,
    name: "Mocha",
    category: "Specialty",
    price: 4.25,
    description: "Rich chocolate, espresso and steamed milk finished with cream.",
    image: coffeeSvg("#ecdcd0", "#4a2c1d", "Mocha"),
    imageAlt: "Mocha topped with whipped cream"
  }
];

function getMenuItem(id) {
  return menu.find((item) => item.id === Number(id)) || null;
}