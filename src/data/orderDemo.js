export const products = [
  {
    name: "Basmati rice",
    size: "5 kg",
    price: 640,
    oldPrice: 699,
    icon: "sack",
    category: "Staples",
  },
  {
    name: "Wheat flour",
    size: "5 kg",
    price: 245,
    oldPrice: 270,
    icon: "sack",
    category: "Staples",
  },
  {
    name: "Toor dal",
    size: "1 kg",
    price: 165,
    icon: "sack",
    category: "Staples",
  },
  {
    name: "Olive oil",
    size: "1 litre",
    price: 320,
    oldPrice: 360,
    icon: "bottle",
    category: "Oils and ghee",
  },
  {
    name: "Sunflower oil",
    size: "1 litre",
    price: 150,
    icon: "bottle",
    category: "Oils and ghee",
  },
  {
    name: "Cow ghee",
    size: "500 ml",
    price: 340,
    oldPrice: 375,
    icon: "jar",
    category: "Oils and ghee",
  },
  {
    name: "Almonds",
    size: "500 g",
    price: 480,
    oldPrice: 520,
    icon: "jar",
    category: "Pantry",
  },
  { name: "Honey", size: "500 g", price: 260, icon: "jar", category: "Pantry" },
  {
    name: "Filter coffee",
    size: "250 g",
    price: 180,
    oldPrice: 199,
    icon: "cup",
    category: "Pantry",
  },
  {
    name: "Apples",
    size: "1 kg",
    price: 180,
    oldPrice: 210,
    icon: "apple",
    category: "Fresh",
  },
  {
    name: "Spinach",
    size: "250 g",
    price: 35,
    icon: "leaf",
    category: "Fresh",
  },
  {
    name: "Toned milk",
    size: "1 litre",
    price: 62,
    icon: "bottle",
    category: "Fresh",
  },
];

export const categoryColors = {
  Pantry: { "--tint": "#fbe6d6", "--deep": "#8a4310" },
  Staples: { "--tint": "#f6ecd7", "--deep": "#7a5312" },
  "Oils and ghee": { "--tint": "#e9f1d8", "--deep": "#4a6316" },
  Fresh: { "--tint": "#dff0e2", "--deep": "#1b5e33" },
};

export const pastOrders = [
  { number: 1038, date: "21 Dec 2026", items: ["Honey", "Filter coffee"] },
  {
    number: 1024,
    date: "9 Dec 2026",
    items: ["Wheat flour", "Cow ghee", "Apples"],
  },
];

export const startQuantities = {
  "Basmati rice": 1,
  "Olive oil": 1,
  "Filter coffee": 1,
  Apples: 1,
};

export const formatPrice = (amount) =>
  "₹" + Math.round(amount).toLocaleString("en-IN");
