import { useState, useEffect } from "react";

type Product = {
  id: string;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
};

const Shop = () => {
  const [products, setProducts] = useState<Product[]>([]); // Product
  const [loading, setLoading] = useState(true); // Loading
  const [error, setError] = useState<string | null>(null); // Fehler

  useEffect(() => {
    const url = "https://fakestoreapi.com/products";

    let isActive = true;

    const fetchProducts = async () => {
      try {
        // ## 1. warten aud das Fetch-Ergebnis
        const response = await fetch(url);

        // ## 2. Fehlerbehandlung,
        if (!response.ok) {
          throw new Error(`HTTP error ${response.status}`);
        }

        // ## Response parsen
        const data = await response.json();

        if (isActive) {
          setProducts(data), setError(null);
        }
      } catch (error) {}
    };
    fetchProducts();
  }, []);
  return (
    <div className="p-4 min-h-screen">
      <h2 className="text-2xl text-center font-semibold mb-6">My Shop</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <article
            key={product.id}
            className="bg-white p-6 rounded-xl shadow-xl"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-40 object-contain w-full mb-2"
            />
            <h3 className="text-gray-900 font-medium">
              <span className="text-lg font-bold">Title</span> {product.title}
            </h3>
            {/* <p className="text-gray-500 text-sm mb-2">{product.description}</p> */}
            <div className="flex items-center justify-between mt-4">
              <span className="font-semibold">Price: {product.price}</span>
              <button className="px-3 py-1 bg-blue-800 text-white rounded">
                add
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Shop;

/*</div>
 <div className="min-h-screen bg-gray-100 pt-10">
      <h2 className="text-2xl font-bold text-center">My Shop</h2>
      <div className="p-4">
        <ul className="flex flex-col pl-20 justify-center space-y-4">
          <li className="text-sm font-bold">Obst</li>
          <li>Gemüse</li>
          <li>Getränke</li>
          <li>Lebensmittel</li>
        </ul>
      </div>
    </div> 
*/
