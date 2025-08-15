import { Product } from "@/types/product";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "AeroMax Pro Runner",
    brand: "SoleStep",
    price: 1.0,
    originalPrice: 159.99,
    image: product1,
    category: "Running",
    sizes: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"],
    colors: ["Navy Blue", "Orange Accent"],
    description:
      "Experience ultimate comfort and performance with our flagship running shoe, featuring advanced cushioning technology and breathable mesh upper.",
    features: [
      "Advanced cushioning technology",
      "Breathable mesh upper",
      "Lightweight design",
      "Enhanced grip outsole",
      "Moisture-wicking interior",
    ],
    rating: 4.8,
    reviewCount: 324,
    inStock: true,
  },
  {
    id: "2",
    name: "Urban Street Walker",
    brand: "SoleStep",
    price: 89.99,
    image: product2,
    category: "Casual",
    sizes: ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5"],
    colors: ["Classic White", "Orange Details"],
    description:
      "Perfect for everyday wear, these stylish sneakers combine comfort with contemporary design for the modern urban lifestyle.",
    features: [
      "All-day comfort",
      "Durable construction",
      "Versatile styling",
      "Premium materials",
      "Non-slip sole",
    ],
    rating: 4.6,
    reviewCount: 198,
    inStock: true,
  },
  {
    id: "3",
    name: "Executive Leather Classic",
    brand: "SoleStep",
    price: 199.99,
    image: product3,
    category: "Formal",
    sizes: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5"],
    colors: ["Dark Brown", "Black"],
    description:
      "Sophisticated leather shoes crafted for the modern professional, combining traditional craftsmanship with contemporary comfort.",
    features: [
      "Premium leather construction",
      "Cushioned insole",
      "Professional appearance",
      "Durable leather sole",
      "Handcrafted details",
    ],
    rating: 4.9,
    reviewCount: 87,
    inStock: true,
  },
  {
    id: "4",
    name: "Court King High-Top",
    brand: "SoleStep",
    price: 149.99,
    originalPrice: 179.99,
    image: product4,
    category: "Basketball",
    sizes: [
      "7",
      "7.5",
      "8",
      "8.5",
      "9",
      "9.5",
      "10",
      "10.5",
      "11",
      "11.5",
      "12",
    ],
    colors: ["Black", "Orange Accents"],
    description:
      "Dominate the court with these high-performance basketball shoes featuring superior ankle support and responsive cushioning.",
    features: [
      "High-top ankle support",
      "Responsive cushioning",
      "Durable construction",
      "Superior traction",
      "Breathable materials",
    ],
    rating: 4.7,
    reviewCount: 256,
    inStock: true,
  },
];

export const categories = ["All", "Running", "Casual", "Formal", "Basketball"];
