// Menu data for the Coffee Shop.
// Each item: id, name, category, price (in rupees), description, image (relative path).

const menu = [
  // ---------- Hot Coffee ----------
  { id: 1, name: "Espresso", category: "Hot Coffee", price: 120, description: "Strong, rich single shot of espresso.", image: "images/espresso.jpg" },
  { id: 2, name: "Americano", category: "Hot Coffee", price: 150, description: "Espresso diluted with hot water.", image: "images/americano.jpg" },
  { id: 3, name: "Cappuccino", category: "Hot Coffee", price: 180, description: "Equal parts espresso, steamed milk and foam.", image: "images/cappuccino.jpg" },
  { id: 4, name: "Latte", category: "Hot Coffee", price: 190, description: "Smooth espresso with plenty of steamed milk.", image: "images/latte.jpg" },
  { id: 5, name: "Mocha", category: "Hot Coffee", price: 210, description: "Espresso, chocolate and steamed milk.", image: "images/mocha.jpg" },
  { id: 6, name: "Flat White", category: "Hot Coffee", price: 200, description: "Velvety microfoam over a double ristretto.", image: "images/flatwhite.jpg" },
  { id: 7, name: "Macchiato", category: "Hot Coffee", price: 160, description: "Espresso topped with a dash of foam.", image: "images/macchiato.jpg" },
  { id: 8, name: "Hazelnut Latte", category: "Hot Coffee", price: 220, description: "Latte with roasted hazelnut syrup.", image: "images/hazelnut-latte.jpg" },
  { id: 9, name: "Vanilla Latte", category: "Hot Coffee", price: 215, description: "Latte sweetened with vanilla syrup.", image: "images/vanilla-latte.jpg" },
  { id: 10, name: "Caramel Macchiato", category: "Hot Coffee", price: 230, description: "Vanilla, milk, espresso and caramel drizzle.", image: "images/caramel-macchiato.jpg" },
  { id: 11, name: "Irish Coffee", category: "Hot Coffee", price: 260, description: "Coffee with a shot of Irish whiskey and cream.", image: "images/irish-coffee.jpg" },
  { id: 12, name: "Cortado", category: "Hot Coffee", price: 170, description: "Equal espresso and warm milk.", image: "images/cortado.jpg" },
  { id: 13, name: "Ristretto", category: "Hot Coffee", price: 130, description: "Short, intense espresso shot.", image: "images/ristretto.jpg" },
  { id: 14, name: "Doppio", category: "Hot Coffee", price: 170, description: "Double espresso shot for extra strength.", image: "images/doppio.jpg" },
  { id: 15, name: "Masala Chai Latte", category: "Hot Coffee", price: 160, description: "Spiced chai blended with espresso.", image: "images/masala-chai-latte.jpg" },
  { id: 16, name: "Cinnamon Mocha", category: "Hot Coffee", price: 225, description: "Mocha topped with cinnamon dust.", image: "images/cinnamon-mocha.jpg" },
  { id: 17, name: "Coconut Latte", category: "Hot Coffee", price: 230, description: "Latte made with creamy coconut milk.", image: "images/coconut-latte.jpg" },
  { id: 18, name: "Honey Latte", category: "Hot Coffee", price: 205, description: "Latte sweetened naturally with honey.", image: "images/honey-latte.jpg" },
  { id: 19, name: "Affogato", category: "Hot Coffee", price: 240, description: "Vanilla gelato drowned in a hot espresso shot.", image: "images/affogato.jpg" },
  { id: 20, name: "Turkish Coffee", category: "Hot Coffee", price: 140, description: "Finely ground coffee brewed slow in a cezve.", image: "images/turkish-coffee.jpg" },

  // ---------- Iced Coffee ----------
  { id: 21, name: "Iced Americano", category: "Iced Coffee", price: 160, description: "Espresso over ice with cold water.", image: "images/iced-americano.jpg" },
  { id: 22, name: "Iced Latte", category: "Iced Coffee", price: 200, description: "Chilled espresso and milk over ice.", image: "images/iced-latte.jpg" },
  { id: 23, name: "Iced Mocha", category: "Iced Coffee", price: 220, description: "Chocolate mocha served over ice.", image: "images/iced-mocha.jpg" },
  { id: 24, name: "Iced Caramel Latte", category: "Iced Coffee", price: 230, description: "Iced latte with caramel syrup.", image: "images/iced-caramel-latte.jpg" },
  { id: 25, name: "Iced Vanilla Latte", category: "Iced Coffee", price: 225, description: "Vanilla syrup, espresso and cold milk.", image: "images/iced-vanilla-latte.jpg" },
  { id: 26, name: "Iced Hazelnut Latte", category: "Iced Coffee", price: 230, description: "Hazelnut flavoured iced latte.", image: "images/iced-hazelnut-latte.jpg" },
  { id: 27, name: "Iced Cappuccino", category: "Iced Coffee", price: 190, description: "Cold cappuccino with a light milk foam.", image: "images/iced-cappuccino.jpg" },
  { id: 28, name: "Iced Flat White", category: "Iced Coffee", price: 210, description: "Chilled flat white with microfoam.", image: "images/iced-flat-white.jpg" },
  { id: 29, name: "Iced Coconut Latte", category: "Iced Coffee", price: 240, description: "Dairy-free iced latte with coconut milk.", image: "images/iced-coconut-latte.jpg" },
  { id: 30, name: "Iced Chocolate Mocha", category: "Iced Coffee", price: 235, description: "Double chocolate iced mocha.", image: "images/iced-chocolate-mocha.jpg" },
  { id: 31, name: "Iced Brown Sugar Latte", category: "Iced Coffee", price: 240, description: "Iced latte with brown sugar syrup.", image: "images/iced-brown-sugar-latte.jpg" },
  { id: 32, name: "Iced Matcha Latte", category: "Iced Coffee", price: 215, description: "Matcha green tea blended with cold milk.", image: "images/iced-matcha-latte.jpg" },
  { id: 33, name: "Iced Spanish Latte", category: "Iced Coffee", price: 245, description: "Espresso with condensed milk over ice.", image: "images/iced-spanish-latte.jpg" },
  { id: 34, name: "Iced Mint Mocha", category: "Iced Coffee", price: 230, description: "Mocha with refreshing mint syrup.", image: "images/iced-mint-mocha.jpg" },
  { id: 35, name: "Iced Pistachio Latte", category: "Iced Coffee", price: 250, description: "Pistachio syrup with iced espresso and milk.", image: "images/iced-pistachio-latte.jpg" },
  { id: 36, name: "Frappuccino Coffee", category: "Iced Coffee", price: 260, description: "Blended iced coffee with cream and ice.", image: "images/frappuccino.jpg" },
  { id: 37, name: "Iced Irish Cream Latte", category: "Iced Coffee", price: 255, description: "Iced latte with a creamy Irish flavour.", image: "images/iced-irish-cream-latte.jpg" },
  { id: 38, name: "Iced Salted Caramel Latte", category: "Iced Coffee", price: 245, description: "Caramel latte with a touch of sea salt.", image: "images/iced-salted-caramel-latte.jpg" },
  { id: 39, name: "Iced White Chocolate Mocha", category: "Iced Coffee", price: 240, description: "Sweet white chocolate mocha over ice.", image: "images/iced-white-chocolate-mocha.jpg" },
  { id: 40, name: "Iced Lavender Latte", category: "Iced Coffee", price: 235, description: "Floral lavender syrup in an iced latte.", image: "images/iced-lavender-latte.jpg" },

  // ---------- Cold Brew ----------
  { id: 41, name: "Classic Cold Brew", category: "Cold Brew", price: 190, description: "Slow-steeped coffee served chilled.", image: "images/cold-brew.jpg" },
  { id: 42, name: "Vanilla Cold Brew", category: "Cold Brew", price: 210, description: "Cold brew with vanilla sweet cream.", image: "images/vanilla-cold-brew.jpg" },
  { id: 43, name: "Caramel Cold Brew", category: "Cold Brew", price: 220, description: "Cold brew with caramel and milk.", image: "images/caramel-cold-brew.jpg" },
  { id: 44, name: "Mocha Cold Brew", category: "Cold Brew", price: 225, description: "Cold brew blended with dark chocolate.", image: "images/mocha-cold-brew.jpg" },
  { id: 45, name: "Nitro Cold Brew", category: "Cold Brew", price: 245, description: "Nitrogen-infused cold brew, creamy and smooth.", image: "images/nitro-cold-brew.jpg" },
  { id: 46, name: "Cold Brew Tonic", category: "Cold Brew", price: 230, description: "Cold brew with tonic water and citrus.", image: "images/cold-brew-tonic.jpg" },

  // ---------- Specialty & Beans ----------
  { id: 47, name: "Single Origin Pour Over", category: "Specialty", price: 280, description: "Hand-brewed single origin coffee.", image: "images/pour-over.jpg" },
  { id: 48, name: "French Press", category: "Specialty", price: 240, description: "Full-bodied coffee brewed in a French press.", image: "images/french-press.jpg" },
  { id: 49, name: "Coffee Beans 250g", category: "Beans", price: 450, description: "Freshly roasted whole beans, medium roast.", image: "images/beans-250g.jpg" },
  { id: 50, name: "Coffee Beans 500g", category: "Beans", price: 820, description: "Freshly roasted whole beans, value pack.", image: "images/beans-500g.jpg" }
];

// Look up a menu item by its id. Returns undefined if not found.
function getMenuItem(id) {
  return menu.find(item => item.id === Number(id));
}