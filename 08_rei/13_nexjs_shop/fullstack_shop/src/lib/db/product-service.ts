import { Product } from "../types";

export const products: Product[] = [
  {
    id: 1,
    name: "Caffee Maker",
    price: 199.99,
    description: "",
    imgUrl:
      "https://images.pexels.com/photos/6205737/pexels-photo-6205737.jpeg",
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 299.99,
    description: "Advanced smartwatch with health tracking features",
    imgUrl:
      "https://images.pexels.com/photos/7671475/pexels-photo-7671475.jpeg",
  },
  {
    id: 3,
    name: "Leather Messenger Bag",
    price: 89.99,
    description: "Stylish leather bag for everyday use",
    imgUrl:
      "https://images.pexels.com/photos/2393813/pexels-photo-2393813.jpeg",
  },
  {
    id: 4,
    name: "Wireless Charging Pad",
    price: 34.55,
    description: "Fast wireless charging pad with multiple device support",
    imgUrl:
      "https://images.pexels.com/photos/5083411/pexels-photo-5083411.jpeg",
  },
  {
    id: 5,
    name: "Caffee Maker",
    price: 199.99,
    description: "",
    imgUrl:
      "https://images.pexels.com/photos/6205737/pexels-photo-6205737.jpeg",
  },
  {
    id: 6,
    name: "Smart Watch Pro",
    price: 299.99,
    description: "Advanced smartwatch with health tracking features",
    imgUrl:
      "https://images.pexels.com/photos/7671475/pexels-photo-7671475.jpeg",
  },
  {
    id: 7,
    name: "Leather Messenger Bag",
    price: 89.99,
    description: "Stylish leather bag for everyday use",
    imgUrl:
      "https://images.pexels.com/photos/2393813/pexels-photo-2393813.jpeg",
  },
  {
    id: 8,
    name: "Wireless Charging Pad",
    price: 34.55,
    description: "Fast wireless charging pad with multiple device support",
    imgUrl:
      "https://images.pexels.com/photos/5083411/pexels-photo-5083411.jpeg",
  },
];

export const getProductById = (id: number) => {
  return products.find((p) => p.id === id);
};
