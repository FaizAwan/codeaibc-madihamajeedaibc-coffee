// Menu data for the Coffee Shop.
// Each item has: id, name, category, price (in PKR), description, image (relative path).
// Images live in the images/ folder and are referenced with relative paths.

const menu = [
  {
    id: 1,
    name: "Espresso",
    category: "Hot Coffee",
    price: 250,
    description: "A bold, concentrated shot of freshly ground espresso.",
    image: "images/espresso.jpg"
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Hot Coffee",
    price: 450,
    description: "Equal parts espresso, steamed milk and velvety foam.",
    image: "images/cappuccino.jpg"
  },
  {
    id: 3,
    name: "Latte",
    category: "Hot Coffee",
    price: 480,
    description: "Smooth espresso with plenty of steamed milk.",
    image: "images/latte.jpg"
  },
  {
    id: 4,
    name: "Americano",
    category: "Hot Coffee",
    price: 350,
    description: "Espresso diluted with hot water for a clean, long taste.",
    image: "images/americano.jpg"
  },
  {
    id: 5,
    name: "Iced Latte",
    category: "Iced Coffee",
    price: 500,
    description: "Chilled espresso over milk and ice, lightly sweetened.",
    image: "images/iced-latte.jpg"
  },
  {
    id: 6,
    name: "Cold Brew",
    category: "Cold Brew",
    price: 520,
    description: "Slow-steeped coffee served cold, smooth and low in acid.",
    image: "images/cold-brew.jpg"
  },
  {
    id: 7,
    name: "Caramel Macchiato",
    category: "Specialty",
    price: 550,
    description: "Vanilla milk, espresso and a drizzle of caramel.",
    image: "images/caramel-macchiato.jpg"
  },
  {
    id: 8,
    name: "Mocha",
    category: "Specialty",
    price: 530,
    description: "Espresso, dark chocolate and steamed milk, topped with cream.",
    image: "images/mocha.jpg"
  },
  {
    id: 9,
    name: "Whole Bean Dark Roast",
    category: "Beans",
    price: 1200,
    description: "250g bag of bold, chocolatey dark roast beans.",
    image: "images/dark-roast.jpg"
  },
  {
    id: 10,
    name: "Whole Bean Medium Roast",
    category: "Beans",
    price: 1100,
    description: "250g bag of balanced, nutty medium roast beans.",
    image: "images/medium-roast.jpg"
  }
];

// Look up a single menu item by its id. Returns undefined if not found.
function getMenuItem(id) {
  return menu.find((item) => item.id === Number(id));
}