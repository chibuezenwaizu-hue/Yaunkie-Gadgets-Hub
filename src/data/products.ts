import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    price: 2150000,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    category: "Phones",
    description:
      "Experience Apple's most powerful smartphone with the A18 Pro chip, titanium design, advanced camera system, and incredible battery life.",
    specifications: [
      "256GB Storage",
      "8GB RAM",
      "6.9-inch Super Retina XDR Display",
      "48MP Triple Camera",
      "Face ID",
      "USB-C Charging",
    ],
  },
  {
    id: 2,
    name: "MacBook Pro M4",
    price: 4200000,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    category: "Laptops",
    description:
      "The MacBook Pro M4 delivers exceptional performance for developers, creators, and professionals with Apple's latest M4 chip.",
    specifications: [
      "M4 Chip",
      "16GB Unified Memory",
      "512GB SSD",
      "14-inch Liquid Retina XDR Display",
      "Touch ID",
      "Up to 22 Hours Battery Life",
    ],
  },
  {
    id: 3,
    name: "Samsung Galaxy S25 Ultra",
    price: 1550000,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
    category: "Phones",
    description:
      "Samsung's flagship smartphone featuring Galaxy AI, an advanced camera system, and a stunning AMOLED display.",
    specifications: [
      "256GB Storage",
      "12GB RAM",
      "6.9-inch Dynamic AMOLED Display",
      "200MP Quad Camera",
      "S Pen Included",
      "Fast Charging",
    ],
  },
];