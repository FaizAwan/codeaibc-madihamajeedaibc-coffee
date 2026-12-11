// Menu data for the coffee shop.
// Prices are stored in dollars and formatted by money() in app.js.

const MENU_ITEMS = [
  {
    id: 1,
    name: "Espresso",
    category: "Hot Coffee",
    price: 3.5,
    rating: 4.8,
    description: "A rich, bold shot of espresso with a crema finish.",
    image: "https://images.unsplash.com/photo-1510707593713-f93934f9e5f4?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Cappuccino",
    category: "Hot Coffee",
    price: 4.5,
    rating: 4.7,
    description: "Equal parts espresso, steamed milk and milk foam.",
    image: "https://images.unsplash.com/photo-1534739507739-30e6004b4e4f?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Caffe Latte",
    category: "Hot Coffee",
    price: 4.75,
    rating: 4.6,
    description: "Smooth espresso with plenty of steamed milk.",
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c77?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Iced Americano",
    category: "Iced Coffee",
    price: 3.9,
    rating: 4.4,
    description: "Espresso poured over cold water and ice.",
    image: "https://images.unsplash.com/photo-1559056199-641a0a8b8530?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    name: "Cold Brew",
    category: "Iced Coffee",
    price: 4.25,
    rating: 4.7,
    description: "Slow-steeped coffee served chilled and smooth.",
    image: "https://images.unsplash.com/photo-1551251815-7d9e4b2b8e23?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    name: "Caramel Macchiato",
    category: "Specialty",
    price: 5.25,
    rating: 4.9,
    description: "Vanilla, steamed milk, espresso and caramel drizzle.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a66e1dc?w=400&h=300&fit=crop"
  };
];

// Returns one menu item by id, or undefined if it does not exist.
function getMenuItem(id) {
  return MENU_ITEMS.find((item) => item.id === Number(id));
}