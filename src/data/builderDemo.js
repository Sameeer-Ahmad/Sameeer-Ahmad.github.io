export const devices = [
  { id: "desktop", label: "Desktop", icon: "desktop" },
  { id: "mobile", label: "Web Mobile", icon: "mobile" },
  { id: "android", label: "Android", icon: "android" },
  { id: "ios", label: "iOS", icon: "apple" },
];

export const pages = [
  { id: "home", name: "Home", icon: "home" },
  { id: "category", name: "Category", icon: "grid" },
  { id: "product", name: "Product", icon: "bag" },
  { id: "cart", name: "Cart", icon: "cart" },
];

const everyDevice = devices.map(({ id }) => id);

export const presets = [
  { name: "Market Green", main: "#1f6b3f", second: "#f1c84b", wash: "#eef5ec" },
  { name: "Berry", main: "#8c2344", second: "#f3b6a4", wash: "#fbeff0" },
  { name: "Ocean", main: "#1c4f8f", second: "#8fd0cf", wash: "#ebf3fa" },
  { name: "Sunset", main: "#b3461b", second: "#f6cf7d", wash: "#fdf2e8" },
  { name: "Plum", main: "#553087", second: "#d3bdf0", wash: "#f4effa" },
  { name: "Charcoal", main: "#26272b", second: "#d9d2c5", wash: "#f3f2ef" },
];

export const fonts = {
  Modern: "Archivo, Arial, sans-serif",
  Classic: "Georgia, serif",
  Simple: "system-ui, sans-serif",
};

export const themes = [
  {
    name: "Market",
    header: "classic",
    design: { ...presets[0], font: "Modern", corners: 14, cards: "Left" },
  },
  {
    name: "Boutique",
    header: "centre",
    design: { ...presets[5], font: "Classic", corners: 0, cards: "Centre" },
  },
  {
    name: "Express",
    header: "bold",
    design: { ...presets[3], font: "Simple", corners: 20, cards: "Left" },
  },
  {
    name: "Harbour",
    header: "bold",
    design: { ...presets[2], font: "Modern", corners: 6, cards: "Left" },
  },
];

export const layoutTypes = {
  "Product Collection": {
    group: "E-commerce",
    title: "Fresh this week",
    display: "Grid",
    products: ["Apples", "Almonds", "Olive oil", "Filter coffee"],
  },
  "Category Collection": { group: "E-commerce", title: "Shop by category" },
  "Recently Viewed Products": {
    group: "E-commerce",
    title: "Recently viewed",
    display: "Scroller",
    products: ["Honey", "Basmati rice", "Toned milk", "Spinach", "Cow ghee"],
  },
  "Recommended Products": {
    group: "E-commerce",
    title: "Picked for you",
    display: "Grid",
    products: ["Cow ghee", "Spinach", "Honey", "Basmati rice"],
  },
  "Hero Banner": { group: "Banners" },
  "Marketing Banners": { group: "Banners", title: "Weekend deals" },
  "Search Banner": { group: "Banners", title: "What are you looking for?" },
  "Announcement Bar": {
    group: "Banners",
    title: "Free delivery on orders over ₹499",
  },
  "Image With Text": {
    group: "Content",
    title: "Picked this morning",
    text: "Fruit and vegetables from nearby farms, at your door the same day.",
  },
  Benefits: { group: "Content", title: "Why shop with us" },
  "Rich Text": {
    group: "Content",
    title: "Our story",
    text: "A small neighbourhood store that now delivers across the city.",
  },
  Testimonials: { group: "Content", title: "What customers say" },
  Accordion: { group: "Content", title: "Common questions" },
  "Contact Form": { group: "Content", title: "Write to us" },
  "Category Products": {
    title: "Breakfast",
    display: "Grid",
    products: ["Filter coffee", "Toned milk", "Honey", "Apples"],
  },
  "Product Details": {
    title: "Filter coffee",
    text: "Medium roast, freshly ground and packed the same day.",
  },
  "Cart Items": { title: "Your cart" },
};

export const createLayout = (type, id) => {
  const { group, products, ...values } = layoutTypes[type];
  return { id, type, devices: everyDevice, ...values };
};

const createPage = (...types) => ({
  layouts: types.map((type, index) => createLayout(type, index + 1)),
  timeline: null,
});

export const formatDate = (date) =>
  new Date(`${date}T00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

export const bannerColors = [
  { name: "Green", back: "#dfeedd", ink: "#1d4a2c" },
  { name: "Peach", back: "#f6e0c8", ink: "#5b3214" },
  { name: "Blue", back: "#dde6f8", ink: "#1f2f66" },
  { name: "Pink", back: "#f8e1ea", ink: "#6b1f3a" },
  { name: "Yellow", back: "#f9e8b0", ink: "#4f3c06" },
];

export const bannerIcons = ["leaf", "bread", "tag", "cup", "gift", "star"];

const sameBanner = (color) =>
  Object.fromEntries(everyDevice.map((id) => [id, color]));

export const newHeroTab = {
  name: "New Tab",
  text: "Your banner text",
  icon: "star",
  banners: sameBanner("Pink"),
};

export const startDraft = {
  themeName: "Market",
  design: themes[0].design,
  heroTabs: [
    {
      id: 1,
      name: "Fresh",
      text: "Fresh fruit, every morning",
      icon: "leaf",
      banners: sameBanner("Green"),
    },
    {
      id: 2,
      name: "Bakery",
      text: "Bread, still warm",
      icon: "bread",
      banners: sameBanner("Peach"),
    },
    {
      id: 3,
      name: "Offers",
      text: "Up to 30% off this week",
      icon: "tag",
      banners: sameBanner("Blue"),
    },
  ],
  pages: {
    home: createPage(
      "Hero Banner",
      "Category Collection",
      "Product Collection",
      "Marketing Banners",
      "Recently Viewed Products",
    ),
    category: createPage(
      "Announcement Bar",
      "Category Products",
      "Marketing Banners",
    ),
    product: createPage("Product Details", "Benefits", "Recommended Products"),
    cart: createPage("Cart Items", "Recommended Products"),
  },
  navigation: [
    { id: 1, name: "Offers" },
    { id: 2, name: "Pantry" },
    { id: 3, name: "Fresh" },
    { id: 4, name: "Bakery" },
  ],
  footer: {
    text: "Groceries from nearby farms and shops, every day until 10 pm.",
    links: [
      { id: 1, name: "About us" },
      { id: 2, name: "Delivery areas" },
      { id: 3, name: "Returns" },
      { id: 4, name: "Contact" },
    ],
  },
};
