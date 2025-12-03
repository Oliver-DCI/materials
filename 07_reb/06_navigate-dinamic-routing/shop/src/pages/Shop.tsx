import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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
      } catch (error: any) {
        if (isActive) {
          setError(error.message);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };
    fetchProducts();
  }, []);

  //###. Prüfen .......
  if (loading) return <div>Loading products…</div>;
  if (error) return <div className="text-red-600">Error: {error}</div>;
  return (
    <div className="p-4">
      <h2 className="text-2xl text-center font-semibold mb-6">My Shop</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <article
            key={p.id}
            className="bg-white p-4 rounded shadow hover:shadow-md transition"
          >
            <Link to={`/shop/${p.id}`} className="block">
              <div className="h-40 flex items-center justify-center mb-3">
                <img
                  src={p.image}
                  alt={p.title}
                  className="max-h-36 object-contain"
                />
              </div>

              <h3 className="font-medium hover:underline mb-2">{p.title}</h3>
              <p className="text-slate-600 text-sm mb-2 line-clamp-2">
                {p.description}
              </p>
            </Link>

            <div className="flex items-center justify-between mt-4">
              <span className="font-semibold">€{p.price}</span>
              <Link
                to={`/shop/${p.id}`}
                className="px-3 py-1 border rounded text-sm"
              >
                Details
              </Link>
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
