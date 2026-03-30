import almondOil from "@/assets/products/almond-oil.png";
import coconutOil from "@/assets/products/coconut-oil.png";
import flaxseedOil from "@/assets/products/flaxseed-oil.png";
import groundnutOil from "@/assets/products/groundnut-oil.png";
import mustardOil from "@/assets/products/mustard-oil.png";
import sesameOil from "@/assets/products/sesame-oil.png";
import sunflowerOil from "@/assets/products/sunflower-oil.png";

export interface Product {
  id: string;
  name: string;
  ingredients: string;
  price: number;
  image: string;
  bestseller: boolean;
  category: string;
  description: string;
  weight: string;
}

export const products: Product[] = [
  {
    id: "almond-oil",
    name: "Almond Oil",
    ingredients: "100% Pure Almonds",
    price: 599,
    image: almondOil,
    bestseller: true,
    category: "Cold Pressed Oils",
    description: "Premium cold-pressed almond oil, perfect for cooking and skincare. Rich in Vitamin E and antioxidants.",
    weight: "500ml",
  },
  {
    id: "coconut-oil",
    name: "Coconut Oil",
    ingredients: "100% Pure Coconut",
    price: 349,
    image: coconutOil,
    bestseller: true,
    category: "Cold Pressed Oils",
    description: "Pure and filtered coconut oil made from high-quality coconuts. Ideal for cooking, hair, and skin.",
    weight: "500ml",
  },
  {
    id: "flaxseed-oil",
    name: "Flaxseed Oil",
    ingredients: "100% Flaxseeds",
    price: 449,
    image: flaxseedOil,
    bestseller: false,
    category: "Cold Pressed Oils",
    description: "Nutrient-rich flaxseed oil, high in Omega-3 fatty acids. Great for salads and smoothies.",
    weight: "250ml",
  },
  {
    id: "groundnut-oil",
    name: "Groundnut Oil",
    ingredients: "100% Groundnuts",
    price: 299,
    image: groundnutOil,
    bestseller: true,
    category: "Cooking Oils",
    description: "Traditional cold-pressed groundnut oil. Adds a distinct nutty aroma and flavor to your dishes.",
    weight: "1L",
  },
  {
    id: "mustard-oil",
    name: "Mustard Oil",
    ingredients: "100% Mustard Seeds",
    price: 249,
    image: mustardOil,
    bestseller: false,
    category: "Cooking Oils",
    description: "Strong and pungent mustard oil, essential for Indian cooking. Cold-pressed to retain natural benefits.",
    weight: "1L",
  },
  {
    id: "sesame-oil",
    name: "Sesame Oil",
    ingredients: "100% Sesame Seeds",
    price: 399,
    image: sesameOil,
    bestseller: false,
    category: "Cooking Oils",
    description: "Aromatic sesame oil, widely used in Asian cuisine and Ayurvedic practices. Rich in antioxidants.",
    weight: "500ml",
  },
  {
    id: "sunflower-oil",
    name: "Sunflower Oil",
    ingredients: "100% Sunflower Seeds",
    price: 229,
    image: sunflowerOil,
    bestseller: false,
    category: "Cooking Oils",
    description: "Light and healthy sunflower oil. High smoke point makes it perfect for frying and everyday cooking.",
    weight: "1L",
  },
];
