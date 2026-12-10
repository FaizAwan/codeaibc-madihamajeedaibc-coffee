// Menu data and coffee illustrations for CodeAIBC Coffee Shop.
// Prices are in Indian Rupees (Rs).

// Builds a coffee cup SVG picture as a data URL.
// Each drink gets its own colour so the menu looks varied.
function coffeeSvg(name, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="#f7efe6"/>
    <ellipse cx="200" cy="250" rx="130" ry="18" fill="#e6d5c3"/>
    <path d="M120 120 L280 120 L262 240 Q200 262 138 240 Z" fill="#ffffff" stroke="#3b2a20" stroke-width="4"/>
    <path d="M280 145 Q330 145 326 185 Q322 220 272 218" fill="none" stroke="#3b2a20" stroke-width="10"/>
    <ellipse cx="200" cy="120" rx="80" ry="14" fill="${color}"/>
    <ellipse cx="200" cy="120" rx="66" ry="9" fill="#5a3825"/>
    <text x="200" y="285" font-family="Arial, sans-serif" font-size="20" text-anchor="middle" fill="#3b2a20">${name}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const menu = [
  {
    id: 1,
    name: "Espresso",
    category: "Hot Coffee",
    price: 120,
    description: "Strong and rich single shot of pure coffee.",
    image: coffeeSvg("Espresso", "#8b5a2b"),
    rating: 4.6
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Hot Coffee",
    price: 180,
    description: "Equal parts espresso, steamed milk and milk foam.",
    image: coffeeSvg("Cappuccino", "#c08a52"),
    rating: 4.8
  },
  {
    id: 3,
    name: "Cold Coffee",
    category: "Cold Coffee",
    price: 210,
    description: "Chilled coffee blended with milk and ice.",
    image: coffeeSvg("Cold Coffee", "#6b4226"),
    rating: 4.7
  },
  {
    id: 4,
    name: "Caramel Latte",
    category: "Hot Coffee",
    price: 220,
    description: "Smooth latte with a golden caramel drizzle.",
    image: coffeeSvg("Caramel Latte", "#d49a4a"),
    rating: 4.9
  },
  {
    id: 5,
    name: "Mocha",
    category: "Hot Coffee",
    price: 200,
    description: "Espresso blended with dark chocolate and milk.",
    image: coffeeSvg("Mocha", "#5b3324"),
    rating: 4.5
  },
  {
    id: 6,
    name: "Iced Americano",
    category: "Cold Coffee",
    price: 150,
    description: "Espresso poured over cold water and ice.",
    image: coffeeSvg("Iced Americano", "#4a2e1e"),
    rating: 4.4
  }
];

// Returns one menu item by its id, or undefined if not found.
function getMenuItem(id) {
  return menu.find(item => item.id === Number(id));
}