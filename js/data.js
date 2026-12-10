// Menu data: every coffee item with its price and image.
// Images are relative paths so the site works from any sub-folder.

const menu = [
  // ---------- Hot Coffee ----------
  { id: 1, name: "Espresso", category: "Hot Coffee", price: 150, description: "Strong, rich single shot of espresso.", image: "images/espresso.jpg" },
  { id: 2, name: "Double Espresso", category: "Hot Coffee", price: 200, description: "Double shot for an extra kick.", image: "images/double-espresso.jpg" },
  { id: 3, name: "Americano", category: "Hot Coffee", price: 180, description: "Espresso diluted with hot water.", image: "images/americano.jpg" },
  { id: 4, name: "Cappuccino", category: "Hot Coffee", price: 220, description: "Espresso with steamed milk and thick foam.", image: "images/cappuccino.jpg" },
  { id: 5, name: "Latte", category: "Hot Coffee", price: 240, description: "Smooth espresso with lots of steamed milk.", image: "images/latte.jpg" },
  { id: 6, name: "Flat White", category: "Hot Coffee", price: 230, description: "Velvety microfoam over a double ristretto.", image: "images/flat-white.jpg" },
  { id: 7, name: "Macchiato", category: "Hot Coffee", price: 190, description: "Espresso topped with a dash of foam.", image: "images/macchiato.jpg" },
  { id: 8, name: "Mocha", category: "Hot Coffee", price: 260, description: "Latte with rich chocolate.", image: "images/mocha.jpg" },
  { id: 9, name: "Hazelnut Latte", category: "Hot Coffee", price: 270, description: "Latte flavored with toasted hazelnut.", image: "images/hazelnut-latte.jpg" },
  { id: 10, name: "Vanilla Latte", category: "Hot Coffee", price: 260, description: "Classic latte with sweet vanilla syrup.", image: "images/vanilla-latte.jpg" },
  { id: 11, name: "Caramel Latte", category: "Hot Coffee", price: 270, description: "Latte finished with buttery caramel.", image: "images/caramel-latte.jpg" },
  { id: 12, name: "Cortado", category: "Hot Coffee", price: 200, description: "Equal parts espresso and warm milk.", image: "images/cortado.jpg" },
  { id: 13, name: "Irish Coffee", category: "Hot Coffee", price: 320, description: "Coffee with Irish whiskey and cream.", image: "images/irish-coffee.jpg" },
  { id: 14, name: "Turkish Coffee", category: "Hot Coffee", price: 160, description: "Finely ground coffee brewed in a cezve.", image: "images/turkish-coffee.jpg" },
  { id: 15, name: "Filter Coffee", category: "Hot Coffee", price: 140, description: "Classic drip-brewed black coffee.", image: "images/filter-coffee.jpg" },
  { id: 16, name: "French Press", category: "Hot Coffee", price: 210, description: "Full-bodied coffee steeped and pressed.", image: "images/french-press.jpg" },
  { id: 17, name: "Pour Over", category: "Hot Coffee", price: 230, description: "Hand-poured single origin brew.", image: "images/pour-over.jpg" },
  { id: 18, name: "Masala Chai Latte", category: "Hot Coffee", price: 230, description: "Coffee blended with warm chai spices.", image: "images/masala-chai-latte.jpg" },
  { id: 19, name: "Cinnamon Mocha", category: "Hot Coffee", price: 275, description: "Mocha dusted with cinnamon.", image: "images/cinnamon-mocha.jpg" },
  { id: 20, name: "Honey Latte", category: "Hot Coffee", price: 255, description: "Latte sweetened naturally with honey.", image: "images/honey-latte.jpg" },

  // ---------- Iced Coffee ----------
  { id: 21, name: "Iced Americano", category: "Iced Coffee", price: 190, description: "Chilled espresso over ice and water.", image: "images/iced-americano.jpg" },
  { id: 22, name: "Iced Latte", category: "Iced Coffee", price: 250, description: "Espresso, cold milk and plenty of ice.", image: "images/iced-latte.jpg" },
  { id: 23, name: "Iced Mocha", category: "Iced Coffee", price: 270, description: "Iced latte with chocolate syrup.", image: "images/iced-mocha.jpg" },
  { id: 24, name: "Iced Caramel Macchiato", category: "Iced Coffee", price: 285, description: "Vanilla, milk, espresso and caramel drizzle.", image: "images/iced-caramel-macchiato.jpg" },
  { id: 25, name: "Iced Vanilla Latte", category: "Iced Coffee", price: 265, description: "Cold latte with sweet vanilla.", image: "images/iced-vanilla-latte.jpg" },
  { id: 26, name: "Iced Hazelnut Latte", category: "Iced Coffee", price: 275, description: "Cold latte with hazelnut flavor.", image: "images/iced-hazelnut-latte.jpg" },
  { id: 27, name: "Iced Caramel Latte", category: "Iced Coffee", price: 275, description: "Chilled latte with caramel sauce.", image: "images/iced-caramel-latte.jpg" },
  { id: 28, name: "Iced White Mocha", category: "Iced Coffee", price: 285, description: "Sweet white chocolate over ice.", image: "images/iced-white-mocha.jpg" },
  { id: 29, name: "Iced Coconut Latte", category: "Iced Coffee", price: 280, description: "Latte with creamy coconut milk.", image: "images/iced-coconut-latte.jpg" },
  { id: 30, name: "Iced Matcha Latte", category: "Iced Coffee", price: 290, description: "Matcha green tea blended with cold milk.", image: "images/iced-matcha-latte.jpg" },
  { id: 31, name: "Frappe", category: "Iced Coffee", price: 260, description: "Blended iced coffee with a frothy top.", image: "images/frappe.jpg" },
  { id: 32, name: "Affogato", category: "Iced Coffee", price: 250, description: "Vanilla ice cream drowned in espresso.", image: "images/affogato.jpg" },
  { id: 33, name: "Iced Chai Latte", category: "Iced Coffee", price: 255, description: "Spiced chai over ice with milk.", image: "images/iced-chai-latte.jpg" },
  { id: 34, name: "Iced Cappuccino", category: "Iced Coffee", price: 235, description: "Chilled cappuccino with cold foam.", image: "images/iced-cappuccino.jpg" },
  { id: 35, name: "Iced Espresso Tonic", category: "Iced Coffee", price: 230, description: "Espresso poured over tonic water and ice.", image: "images/iced-espresso-tonic.jpg" },

  // ---------- Cold Brew ----------
  { id: 36, name: "Classic Cold Brew", category: "Cold Brew", price: 220, description: "Slow-steeped cold brew, smooth and bold.", image: "images/classic-cold-brew.jpg" },
  { id: 37, name: "Vanilla Cold Brew", category: "Cold Brew", price: 240, description: "Cold brew with vanilla syrup.", image: "images/vanilla-cold-brew.jpg" },
  { id: 38, name: "Caramel Cold Brew", category: "Cold Brew", price: 250, description: "Cold brew sweetened with caramel.", image: "images/caramel-cold-brew.jpg" },
  { id: 39, name: "Hazelnut Cold Brew", category: "Cold Brew", price: 250, description: "Cold brew with roasted hazelnut.", image: "images/hazelnut-cold-brew.jpg" },
  { id: 40, name: "Coconut Cold Brew", category: "Cold Brew", price: 260, description: "Cold brew with coconut cream.", image: "images/coconut-cold-brew.jpg" },
  { id: 41, name: "Nitro Cold Brew", category: "Cold Brew", price: 280, description: "Nitrogen-infused, creamy and foamy.", image: "images/nitro-cold-brew.jpg" },
  { id: 42, name: "Cold Brew Tonic", category: "Cold Brew", price: 270, description: "Cold brew mixed with sparkling tonic.", image: "images/cold-brew-tonic.jpg" },
  { id: 43, name: "Cold Brew with Cream", category: "Cold Brew", price: 230, description: "Cold brew topped with sweet cream.", image: "images/cold-brew-cream.jpg" },
  { id: 44, name: "Mocha Cold Brew", category: "Cold Brew", price: 265, description: "Cold brew with chocolate and milk.", image: "images/mocha-cold-brew.jpg" },
  { id: 45, name: "Cold Brew Float", category: "Cold Brew", price: 290, description: "Cold brew with a scoop of vanilla ice cream.", image: "images/cold-brew-float.jpg" },

  // ---------- Specialty ----------
  { id: 46, name: "Dalgona Coffee", category: "Specialty", price: 260, description: "Whipped coffee cream over cold milk.", image: "images/dalgona-coffee.jpg" },
  { id: 47, name: "Bulletproof Coffee", category: "Specialty", price: 300, description: "Coffee blended with butter and MCT oil.", image: "images/bulletproof-coffee.jpg" },
  { id: 48, name: "Espresso Martini", category: "Specialty", price: 420, description: "Espresso, vodka and coffee liqueur.", image: "images/espresso-martini.jpg" },
  { id: 49, name: "Coffee Smoothie", category: "Specialty", price: 280, description: "Blended coffee with banana and milk.", image: "images/coffee-smoothie.jpg" },
  { id: 50, name: "Salted Caramel Coffee", category: "Specialty", price: 290, description: "Coffee with salted caramel and cream.", image: "images/salted-caramel-coffee.jpg" }
];

// Find one menu item by its id. Used by the cart and checkout.
function getMenuItem(id) {
  return menu.find(item => item.id === Number(id)) || null;
}