import { categoryColors } from "./orderDemo";

export const tabs = [
  { id: "details", name: "Product details" },
  { id: "variants", name: "Variants" },
  { id: "photos", name: "Photos" },
  { id: "pricing", name: "Pricing" },
  { id: "inventory", name: "Inventory" },
  { id: "other", name: "Other details" },
];

export const stores = ["City Store", "Lake Store"];

export const extraValues = { Grind: "Filter ground", Weight: "1 kg" };

export const photoColors = {
  sack: categoryColors.Staples,
  cup: categoryColors.Pantry,
  jar: categoryColors["Oils and ghee"],
  leaf: categoryColors.Fresh,
};

const startPrices = { "250 g": "199", "500 g": "360", "1 kg": "690" };

export const createVariant = (id, values) => ({
  id,
  values,
  barcode: `89010420${id}`,
  photos: ["sack"],
  variesByStore: false,
  prices: {
    everywhere: { price: startPrices[values[1]], discount: "0", tiers: [] },
  },
  stock: { "City Store": "20", "Lake Store": "20" },
  lowStock: "10",
});

export const getVariantName = ({ values }) => values.join(", ");

export const startProduct = {
  brand: "Hill Farm",
  name: "Filter coffee",
  category: "Coffee and tea",
  tag: "Breakfast",
  description: "Medium roast, freshly ground and packed the same day.",
  handlingDays: "2",
  bulkOrder: "25",
  origin: "Karnataka, India",
  isPerishable: false,
  options: [
    { name: "Grind", values: ["Whole bean", "Ground"] },
    { name: "Weight", values: ["250 g", "500 g"] },
  ],
  variants: [
    {
      ...createVariant(1, ["Whole bean", "250 g"]),
      photos: ["sack", "cup"],
      prices: {
        everywhere: {
          price: "199",
          discount: "19",
          tiers: [{ id: 1, quantity: "3", price: "170" }],
        },
      },
      stock: { "City Store": "24", "Lake Store": "6" },
    },
    {
      ...createVariant(2, ["Whole bean", "500 g"]),
      photos: ["sack", "jar"],
    },
    {
      ...createVariant(3, ["Ground", "250 g"]),
      photos: ["cup", "leaf"],
    },
    {
      ...createVariant(4, ["Ground", "500 g"]),
      photos: ["jar"],
      stock: { "City Store": "18", "Lake Store": "0" },
    },
  ],
};
