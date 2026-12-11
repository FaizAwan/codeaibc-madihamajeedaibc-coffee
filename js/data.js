// Menu items for the coffee shop.
// Each item has an image URL so product cards can show real pictures.
const MENU_ITEMS = [
  {
    id: "coffee-1",
    name: "Espresso",
    category: "Hot Coffee",
    price: 3.5,
    rating: 4.8,
    description: "Rich, bold espresso shot with a smooth crema on top.",
    image: "https://images.unsplash.com/photo-1510707595797-94be7e5456e0?w=400&q=80"
  },
  {
    id: "coffee-2",
    name: "Cappuccino",
    category: "Hot Coffee",
    price: 4.5,
    rating: 4.7,
    description: "Espresso with steamed milk and thick milk foam.",
    image: "https://images.unsplash.com/photo-1534738914712-a17e916310e6?w=400&q=80"
  },
  {
    id: "coffee-3",
    name: "Latte",
    category: "Hot Coffee",
    price: 4.5,
    rating: 4.6,
    description: "Creamy espresso with steamed milk and a light foam layer.",
    image: "https://images.unsplash.com/photo-1572442388716-1e213c32a5d4?w=400&q=80"
  },
  {
    id: "coffee-4",
    name: "Americano",
    category: "Hot Coffee",
    price: 4.0,
    rating: 4.5,
    description: "Espresso diluted with hot water for a smooth, mild taste.",
    image: "https://images.unsplash.com/photo-1544787219-7f40ccba77e0?w=400&q=80"
  },
  {
    id: "coffee-5",
    name: "Mocha",
    category: "Hot Coffee",
    price: 5.0,
    rating: 4.9,
    description: "Espresso with chocolate syrup and steamed milk.",
    image: "https://images.unsplash.com/photo-1553913199-6e0a4a7d962b?w=400&q=80"
  },
  {
    id: "coffee-6",
    name: "Macchiato",
    category: "Hot Coffee",
    price: 4.2,
    rating: 4.6,
    description: "Espresso marked with a small amount of foamed milk.",
    image: "https://images.unsplash.com/photo-1517656753422-4b9e9a9e3b6d?w=400&q=80"
  },
  {
    id: "drink-1",
    name: "Iced Coffee",
    category: "Cold Drinks",
    price: 4.5,
    rating: 4.7,
    description: "Chilled coffee served over ice with a splash of milk.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80"
  },
  {
    id: "drink-2",
    name: "Cold Brew",
    category: "Cold Drinks",
    price: 5.0,
    rating: 4.8,
    description: "Slow-steeped cold brew coffee, smooth and less acidic.",
    image: "https://images.unsplash.com/photo-1469474918028-6723f5a6e1b1?w=400&q=80"
  },
  {
    id: "drink-3",
    name: "Iced Latte",
    category: "Cold Drinks",
    price: 4.8,
    rating: 4.6,
    description: "Espresso and cold milk poured over ice.",
    image: "https://images.unsplash.com/photo-1447933601403-0c688a17803f?w=400&q=80"
  },
  {
    id: "drink-4",
    name: "Frappuccino",
    category: "Cold Drinks",
    price: 5.5,
    rating: 4.7,
    description: "Blended iced coffee with cream and caramel drizzle.",
    image: "https://images.unsplash.com/photo-1556912212-bc0d3503c57d?w=400&q=80"
  },
  {
    id: "tea-1",
    name: "Green Tea",
    category: "Tea",
    price: 3.5,
    rating: 4.4,
    description: "Light and refreshing green tea.",
    image: "https://images.unsplash.com/photo-1558862131-9f151027633a?w=400&q=80"
  },
  {
    id: "tea-2",
    name: "Chai Latte",
    category: "Tea",
    price: 4.2,
    rating: 4.5,
    description: "Spiced black tea with steamed milk.",
    image: "https://images.unsplash.com/photo-1544787219-7f40ccba77e0?w=400&q=80"
  },
  {
    id: "tea-3",
    name: "Earl Grey",
    category: "Tea",
    price: 3.8,
    rating: 4.3,
    description: "Classic black tea with bergamot flavor.",
    image: "https://images.unsplash.com/photo-1556678842-680a4a7d962b?w=400&q=80"
  },
  {
    id: "snack-1",
    name: "Croissant",
    category: "Snacks",
    price: 3.0,
    rating: 4.6,
    description: "Buttery, flaky French croissant baked fresh daily.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80"
  },
  {
    id: "snack-2",
    name: "Muffin",
    category: "Snacks",
    price: 3.2,
    rating: 4.5,
    description: "Soft blueberry muffin with a crunchy top.",
    image: "https://images.unsplash.com/photo-1605381274291-98d39574e2e3?w=400&q=80"
  },
  {
    id: "snack-3",
    name: "Cookie",
    category: "Snacks",
    price: 2.5,
    rating: 4.4,
    description: "Warm chocolate chip cookie, soft in the middle.",
    image: "https://images.unsplash.com/photo-1499636139214-6e47c7ddc28b?w=400&q=80"
  }
];

// Returns one menu item by id, or undefined if not found.
function getMenuItem(id) {
  return MENU_ITEMS.find((item) => item.id === id);
}