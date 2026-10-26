import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { addToCart } = useCart();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="p-8">Loading product...</p>;
  if (error) return <p className="p-8 text-red-600">{error}</p>;
  if (!product) return <p className="p-8">Product not found.</p>;

  return (
    <main className="mx-auto max-w-5xl p-8">
      <Link to="/products" className="text-blue-600 hover:underline">
        ← Back to Products
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-2xl object-cover"
        />

        <div>
          <p className="text-sm uppercase text-blue-600">{product.category}</p>

          <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>

          <p className="mt-4 text-gray-600">{product.description}</p>

          <p className="mt-5 text-2xl font-bold">
            Rs. {Number(product.price ?? 0).toLocaleString("en-PK")}
          </p>

          <p className="mt-3">★ {product.rating ?? "No rating"}</p>
          <button
          type="button"
            onClick={() => addToCart(product) }
            disabled= {Number(product.stock) === 0}
            className="mt-17 w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {Number(product.stock) === 0 ? "out of stock" : "Add to cart"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
