import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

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
      <article className="p-6">
        <div>
          <div>
            <img src={product.image} alt="" />
          </div>
          <div>
            <h2>{product.title}</h2>
            <p>{product.category}</p>
            <p>{product.description}</p>
            <p>{product.price}</p>
            <div className="flex  gap-10">
              <button className="bg-blue-700 px-4 py-1 text-white rounded">
                In den Warenkorb
              </button>
              <button>Merken</button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ShopDetails;
