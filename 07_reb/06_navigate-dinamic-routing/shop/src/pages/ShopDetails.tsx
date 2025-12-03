import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

type Product = {
  id: string;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
};

const ShopDetails = () => {
  const [product, setProduct] = useState<Product | null>(null); // Product
  const [loading, setLoading] = useState(true); // Loading
  const [error, setError] = useState<string | null>(null); // Fehler

  const { id } = useParams<{ id: string }>();
  if (!id) {
    return (
      <div className="tex-red-200 text-2xl font-bold">
        <p>Kein Produkt mit der Id gefunden</p>
      </div>
    );
  }

  useEffect(() => {
    const url: string = `https://fakestoreapi.com/products/${encodeURIComponent(
      id
    )}`;
    const fetchProduct = async () => {
      setLoading(true);
      try {
        // ## 1.
        const response = await fetch(url);

        // ## 2.
        if (!response.ok) {
          throw new Error(`HTPP error status ${response.status}`);
        }

        // ## 3. parsen
        const data = (await response.json()) as Product;
        setProduct(data);
      } catch (error) {
        setError("fehler beim Fetchen");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  //###. Prüfen .......
  if (loading) return <div> Fehler beim Loading</div>;
  if (error) return <div>Error</div>;
  if (!product) return <div>Kein Produkt gefunden</div>;

  return (
    <div className="min-h-screen">
      <div className="flex items-center justify-center p-4">
        <p className="text-2xl text-gray-500">Product: {id}</p>
      </div>
      <article className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <Link
          to="/shop"
          className="px-4 py-1 bg-yellow-400  rounded border mb-2"
        >
          back to Shop
        </Link>
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-80 object-contain"
            />
          </div>

          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-2 text-gray-700">
              {product.title}
            </h1>
            <p className="text-slate-700 mb-4">{product.description}</p>
            <p className="text-sm mb-2">Kategorie: {product.category}</p>
            <p className="text-2xl font-semibold mb-4">€{product.price}</p>

            <div className="flex gap-3">
              <button className="px-4 py-2 bg-blue-700 text-white rounded">
                In den Warenkorb
              </button>
              <button className="px-4 py-2 border rounded">Merken</button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ShopDetails;
