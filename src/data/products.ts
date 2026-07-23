import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 16 Pro Max",
    price: 2150000,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    category: "Phones",
  },
  {
    id: 2,
    name: "MacBook Pro M4",
    price: 4200000,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    category: "Laptops",
  },
  {
    id: 3,
    name: "Samsung Galaxy S25 Ultra",
    price: 1550000,
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600",
    category: "Phones",
  },
];