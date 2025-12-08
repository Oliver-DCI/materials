// src/data/products.ts
export type Product = {
  id: string;
  name: string;
  price: string;
  image: string;
  attributes: {
    species: string; // Eigenschaft 1
    color: string; // Eigenschaft 2
    potSize: string; // Eigenschaft 3
    careLevel: string; // Eigenschaft 4
  };
};

export const products: Product[] = [
  {
    id: "orch-1",
    name: "Phalaenopsis 'White Breeze'",
    price: "29€",
    image:
      "https://images.unsplash.com/photo-1623061275416-24596e40449f?q=80&w=720&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    attributes: {
      species: "Phalaenopsis",
      color: "Weiß",
      potSize: "12 cm",
      careLevel: "Einsteiger",
    },
  },
  {
    id: "orch-2",
    name: "Cattleya 'Pink Glow'",
    price: "39€",
    image:
      "https://images.unsplash.com/photo-1713684254713-228689f55e0e?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    attributes: {
      species: "Cattleya",
      color: "Rosa",
      potSize: "14 cm",
      careLevel: "Fortgeschritten",
    },
  },
  {
    id: "orch-3",
    name: "Dendrobium 'Mini Charm'",
    price: "19€",
    image:
      "https://plus.unsplash.com/premium_photo-1676253696267-15bb9df65b15?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    attributes: {
      species: "Dendrobium",
      color: "Violett",
      potSize: "10 cm",
      careLevel: "Einsteiger",
    },
  },
  {
    id: "orch-4",
    name: "Oncidium 'Sun Drops'",
    price: "34€",
    image:
      "https://images.unsplash.com/photo-1701456143122-95749914ddba?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    attributes: {
      species: "Oncidium",
      color: "Gelb",
      potSize: "13 cm",
      careLevel: "Mittel",
    },
  },
  {
    id: "orch-1",
    name: "Phalaenopsis 'White Breeze'",
    price: "29€",
    image:
      "https://images.unsplash.com/photo-1623061275416-24596e40449f?q=80&w=720&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    attributes: {
      species: "Phalaenopsis",
      color: "Weiß",
      potSize: "12 cm",
      careLevel: "Einsteiger",
    },
  },
  {
    id: "orch-2",
    name: "Cattleya 'Pink Glow'",
    price: "39€",
    image:
      "https://images.unsplash.com/photo-1713684254713-228689f55e0e?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    attributes: {
      species: "Cattleya",
      color: "Rosa",
      potSize: "14 cm",
      careLevel: "Fortgeschritten",
    },
  },
  {
    id: "orch-3",
    name: "Dendrobium 'Mini Charm'",
    price: "19€",
    image:
      "https://plus.unsplash.com/premium_photo-1676253696267-15bb9df65b15?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    attributes: {
      species: "Dendrobium",
      color: "Violett",
      potSize: "10 cm",
      careLevel: "Einsteiger",
    },
  },
  {
    id: "orch-4",
    name: "Oncidium 'Sun Drops'",
    price: "34€",
    image:
      "https://images.unsplash.com/photo-1701456143122-95749914ddba?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    attributes: {
      species: "Oncidium",
      color: "Gelb",
      potSize: "13 cm",
      careLevel: "Mittel",
    },
  },
];
