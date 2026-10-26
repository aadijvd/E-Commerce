import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";


function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <>
      <div className="relative m-3 overflow-hidden rounded-xl bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5 pt-2">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
          {product.category}
        </p>

        <h3 className="mt-2 text-lg font-bold text-gray-800">
          {product.name}
        </h3>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-amber-400">★</span>
          <span className="text-sm font-semibold">{product.rating}</span>
          <span className="text-sm text-gray-400">Customer rating</span>
        </div>

        <div className="mt-4">
          <span className="text-xl font-extrabold text-gray-900">
            $ {Number(product.price ?? 0).toLocaleString("en-PK")}
          </span>
        </div>

        <Link
          to={`/products/${product._id}`}
          className="mt-5 block w-full rounded-xl border border-blue-600 px-4 py-3 text-center font-semibold text-blue-600 transition hover:bg-blue-50"
        >
          View Product
        </Link>

        <button
          type="button"
            onClick={() => addToCart(product) }
            disabled= {Number(product.stock) === 0}
          className="mt-3 w-full cursor-pointer rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {Number(product.stock) === 0 ? "out os stock" : "+ Add to cart"}
        </button>
      </div>
    </>
  );
}

export default ProductCard;