/*
  Valley Dry Fruits products.
  TODO: Prices aur products abhi sample/placeholder hain.
  Client se asli list aur prices lekar yahin replace karna hai.
  imageName = src/Asset/ mein image ka naam (bina extension ke).
*/
export const categories = [
  "All",
  "Nuts",
  "Dried Fruits",
  "Seeds & Makhana",
  "Mixes & Gift Packs",
];

export const products = [
  // Nuts
  {
    id: "almonds",
    name: "Premium Almonds",
    category: "Nuts",
    price: 450,
    weight: "500 g",
    imageName: "product-almonds",
    description: "Crunchy, rich and naturally sweet almonds, ideal for daily snacking.",
  },
  {
    id: "cashews",
    name: "Whole Cashews",
    category: "Nuts",
    price: 550,
    weight: "500 g",
    imageName: "product-cashews",
    description: "Creamy, buttery whole cashews for snacking, sweets and cooking.",
  },
  {
    id: "walnuts",
    name: "Walnut Kernels",
    category: "Nuts",
    price: 600,
    weight: "500 g",
    imageName: "product-walnuts",
    description: "Crisp walnut halves with a mild, earthy taste, great with breakfast.",
  },
  {
    id: "pistachios",
    name: "Roasted Pistachios",
    category: "Nuts",
    price: 750,
    weight: "500 g",
    imageName: "product-pistachios",
    description: "Lightly roasted pistachios, a favourite for gifting and festive treats.",
  },

  // Dried Fruits
  {
    id: "raisins",
    name: "Golden Raisins",
    category: "Dried Fruits",
    price: 220,
    weight: "500 g",
    imageName: "product-raisins",
    description: "Soft, sweet and juicy raisins, perfect for desserts and snacking.",
  },
  {
    id: "figs",
    name: "Dried Figs (Anjeer)",
    category: "Dried Fruits",
    price: 650,
    weight: "500 g",
    imageName: "product-figs",
    description: "Naturally sweet dried figs with a soft, chewy texture.",
  },
  {
    id: "dates",
    name: "Premium Dates",
    category: "Dried Fruits",
    price: 300,
    weight: "500 g",
    imageName: "product-dates",
    description: "Soft, rich and caramel-like dates for every season.",
  },
  {
    id: "apricots",
    name: "Dried Apricots",
    category: "Dried Fruits",
    price: 480,
    weight: "500 g",
    imageName: "product-apricots",
    description: "Tangy-sweet dried apricots, great as a snack or in desserts.",
  },

  // Seeds & Makhana
  {
    id: "makhana",
    name: "Roasted Makhana",
    category: "Seeds & Makhana",
    price: 400,
    weight: "250 g",
    imageName: "product-makhana",
    description: "Light, crunchy fox nuts, a popular healthy evening snack.",
  },
  {
    id: "pumpkin-seeds",
    name: "Pumpkin Seeds",
    category: "Seeds & Makhana",
    price: 350,
    weight: "250 g",
    imageName: "product-pumpkin-seeds",
    description: "Crunchy green pumpkin seeds for salads, snacking and breakfast bowls.",
  },
  {
    id: "sunflower-seeds",
    name: "Sunflower Seeds",
    category: "Seeds & Makhana",
    price: 280,
    weight: "250 g",
    imageName: "product-sunflower-seeds",
    description: "Mild, nutty sunflower seeds, easy to add to any meal.",
  },

  // Mixes & Gift Packs
  {
    id: "mixed",
    name: "Mixed Dry Fruits",
    category: "Mixes & Gift Packs",
    price: 520,
    weight: "500 g",
    imageName: "product-mixed",
    description: "A balanced mix of almonds, cashews, raisins, pistachios and walnuts.",
  },
  {
    id: "gift-box",
    name: "Premium Gift Box",
    category: "Mixes & Gift Packs",
    price: 1200,
    weight: "1 kg",
    imageName: "product-gift-box",
    description: "An assorted dry fruits gift box, ideal for festivals and special occasions.",
  },
];

export const featuredProducts = products.slice(0, 4);