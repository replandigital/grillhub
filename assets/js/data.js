/* GrillHub menu data. Prices in EGP. Photos: Unsplash (free licence), referenced by id. */
window.GH = {
  currency: 'EGP',
  deliveryFee: 25,
  freeDeliveryOver: 500,
  serviceFee: 0.05,
  minOrder: 120,
  promo: {GRILL20: .20, WELCOME10: .10},
  cats: [
    {id: 'burgers', name: 'Burgers', icon: 'burger'},
    {id: 'chicken', name: 'Chicken', icon: 'chicken'},
    {id: 'steaks', name: 'Steaks & BBQ', icon: 'steak'},
    {id: 'sides', name: 'Sides', icon: 'fries'},
    {id: 'drinks', name: 'Drinks', icon: 'drink'},
    {id: 'desserts', name: 'Desserts', icon: 'cake'},
  ],
  items: [
    {id: 'classic', cat: 'burgers', name: 'Classic Burger', desc: 'Beef patty, cheddar cheese, lettuce, tomato, onion, special sauce.', price: 165, img: '1571091718767-18b5b1457add', tag: 'Best Seller', rating: 4.9, kcal: 720, sig: 1},
    {id: 'bbq-bacon', cat: 'burgers', name: 'BBQ Bacon Burger', desc: 'Beef patty, crispy beef bacon, BBQ sauce, cheddar, onion rings.', price: 195, img: '1607013251379-e6eecfffe234', rating: 4.8, kcal: 890, sig: 1},
    {id: 'mushroom', cat: 'burgers', name: 'Mushroom Swiss', desc: 'Beef patty, sautéed mushrooms, Swiss cheese, fresh greens.', price: 185, img: '1571091655789-405eb7a3a3a8', rating: 4.7, kcal: 780, sig: 1},
    {id: 'jalapeno', cat: 'burgers', name: 'Spicy Jalapeño', desc: 'Beef patty, jalapeños, pepper jack cheese, spicy mayo.', price: 190, img: '1603064752734-4c48eff53d05', tag: 'Spicy', rating: 4.8, kcal: 810, sig: 1},
    {id: 'double', cat: 'burgers', name: 'Double Smash', desc: 'Two smashed patties, double cheddar, pickles, house sauce.', price: 230, img: '1586816001966-79b736744398', tag: 'New', rating: 4.9, kcal: 1050},
    {id: 'truffle', cat: 'burgers', name: 'Truffle Burger', desc: 'Angus patty, truffle mayo, caramelised onion, aged cheddar.', price: 245, img: '1608767221051-2b9d18f35a2f', rating: 4.7, kcal: 920},
    {id: 'spicy-chicken', cat: 'chicken', name: 'Spicy Chicken Burger', desc: 'Crispy fried chicken, hot glaze, slaw, pickles. Feel the heat!', price: 175, img: '1705131186176-1c7cdb830815', tag: 'Spicy', rating: 4.8, kcal: 760},
    {id: 'crispy-chicken', cat: 'chicken', name: 'Crispy Chicken Sandwich', desc: 'Buttermilk fried chicken, lettuce, mayo, brioche bun.', price: 160, img: '1700768400970-428c50bffc11', rating: 4.6, kcal: 690},
    {id: 'chicken-combo', cat: 'chicken', name: 'Chicken & Fries Plate', desc: 'Crispy chicken sandwich served with a basket of fries.', price: 210, img: '1703219342329-fce8488cf443', rating: 4.7, kcal: 980},
    {id: 'ribeye', cat: 'steaks', name: 'Grilled Ribeye', desc: '300g ribeye, garlic butter, grilled vegetables.', price: 420, img: '1594041680534-e8c8cdebd659', rating: 4.9, kcal: 880},
    {id: 'bbq-platter', cat: 'steaks', name: 'BBQ Mixed Platter', desc: 'Grilled meats, kofta and chicken with BBQ sauce and bread.', price: 380, img: '1601356616077-695728ae17cb', tag: 'Sharing', rating: 4.8, kcal: 1300},
    {id: 'fries', cat: 'sides', name: 'Classic Fries', desc: 'Golden, crispy, lightly salted.', price: 55, img: '1630384060421-cb20d0e0649d', rating: 4.7, kcal: 360},
    {id: 'loaded', cat: 'sides', name: 'Loaded Cheese Fries', desc: 'Fries, cheddar sauce, jalapeños, crispy onions.', price: 85, img: '1762303441992-ab59156602a4', rating: 4.8, kcal: 590},
    {id: 'dip-fries', cat: 'sides', name: 'Fries & Garlic Dip', desc: 'Seasoned fries with our creamy garlic dip.', price: 70, img: '1761934051063-1b3ea9516ed7', rating: 4.6, kcal: 450},
    {id: 'choc-shake', cat: 'drinks', name: 'Chocolate Shake', desc: 'Thick chocolate milkshake, whipped cream, cookie crumbs.', price: 90, img: '1572490122747-3968b75cc699', rating: 4.8, kcal: 520},
    {id: 'straw-shake', cat: 'drinks', name: 'Strawberry Shake', desc: 'Fresh strawberries blended with vanilla ice cream.', price: 85, img: '1579954115545-a95591f28bfc', rating: 4.7, kcal: 460},
    {id: 'vanilla-shake', cat: 'drinks', name: 'Vanilla Shake', desc: 'Classic vanilla bean milkshake.', price: 80, img: '1553787499-6f9133860278', rating: 4.6, kcal: 430},
    {id: 'sundae', cat: 'desserts', name: 'Brownie Sundae', desc: 'Warm brownie, vanilla ice cream, chocolate sauce.', price: 95, img: '1568901839119-631418a3910d', rating: 4.9, kcal: 610},
    {id: 'ice-cream', cat: 'desserts', name: 'Ice Cream Cup', desc: 'Two scoops with your choice of topping.', price: 60, img: '1594488506255-a8bbfdeedbaf', rating: 4.6, kcal: 300},
  ],
  /* option groups applied by category */
  options: {
    burgers: [
      {id: 'size', name: 'Choose size', type: 'one', required: true, choices: [['Single', 0], ['Double patty', 60]]},
      {id: 'meal', name: 'Make it a meal', type: 'one', choices: [['Sandwich only', 0], ['Meal: fries + drink', 65], ['Large meal', 85]]},
      {id: 'extras', name: 'Extras', type: 'many', choices: [['Extra cheese', 20], ['Beef bacon', 30], ['Jalapeños', 15], ['Caramelised onion', 15], ['Fried egg', 20]]},
    ],
    chicken: [
      {id: 'spice', name: 'Spice level', type: 'one', required: true, choices: [['Mild', 0], ['Medium', 0], ['Hot', 0]]},
      {id: 'meal', name: 'Make it a meal', type: 'one', choices: [['Sandwich only', 0], ['Meal: fries + drink', 65]]},
      {id: 'extras', name: 'Extras', type: 'many', choices: [['Extra cheese', 20], ['Coleslaw', 15], ['Extra sauce', 10]]},
    ],
    steaks: [
      {id: 'doneness', name: 'Doneness', type: 'one', required: true, choices: [['Medium rare', 0], ['Medium', 0], ['Well done', 0]]},
      {id: 'side', name: 'Side', type: 'one', choices: [['Fries', 0], ['Mashed potatoes', 0], ['Grilled vegetables', 0]]},
    ],
    sides: [
      {id: 'size', name: 'Size', type: 'one', required: true, choices: [['Regular', 0], ['Large', 20]]},
      {id: 'dips', name: 'Dips', type: 'many', choices: [['Ketchup', 0], ['Garlic mayo', 10], ['Cheddar sauce', 15], ['BBQ sauce', 10]]},
    ],
    drinks: [
      {id: 'size', name: 'Size', type: 'one', required: true, choices: [['Regular', 0], ['Large', 20]]},
    ],
    desserts: [
      {id: 'topping', name: 'Topping', type: 'one', choices: [['Chocolate', 0], ['Caramel', 0], ['Strawberry', 0]]},
    ],
  },
  deals: [
    {kicker: "Today's Deal", title: 'Classic Burger<br>+ Fries + Drink', price: 199, item: 'classic', preset: {meal: 1}, img: '1551782450-a2132b4ba21d', cta: 'Order Now'},
    {kicker: 'New Arrival', title: 'Spicy<br>Chicken Burger', sub: 'Feel the heat!', price: 175, item: 'spicy-chicken', img: '1705131186176-1c7cdb830815', cta: 'Try It Now', hot: 1},
  ],
  reviews: [
    ['Ahmed R.', 'Best burgers in town! Fresh ingredients and amazing taste. Highly recommended!'],
    ['Sara M.', 'The atmosphere is great and the food is even better. My go-to place for burgers!'],
    ['Omar K.', 'Fast service, delicious food, and friendly staff. Will definitely come again!'],
    ['Nour H.', 'Ordered for the whole office and it arrived hot and on time. The truffle burger is unreal.'],
    ['Youssef A.', 'The app is so easy to use and tracking my order was super clear. Loaded fries are a must.'],
  ],
};
