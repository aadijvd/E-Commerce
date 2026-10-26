import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import OrderSummary from "../components/OrderSummary";

function formatPrice(price) {
  return `$ ${Number(price ?? 0).toLocaleString("en-PK", {
    maximumFractionDigits: 2,
  })}`;
}

function Cart() {
  const { cartCount, cartItems, cartTotal, removeFromCart, updateQty } =
    useCart();
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 text-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page heading */}
        <div className="mb-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition hover:text-blue-800"
          >
            <span aria-hidden="true">←</span>
            Continue shopping
          </Link>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Shopping Cart
              </h1>
              <p className="mt-2 text-gray-500">
                Review your items and get ready to checkout.
              </p>
            </div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </span>
          </div>
        </div>

        {/* Empty cart */}
        {cartItems.length === 0 ? (
          <section className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-4xl">
              🛍️
            </div>

            <h2 className="mt-6 text-2xl font-bold">Your cart is empty</h2>

            <p className="mx-auto mt-3 max-w-md text-gray-500">
              Looks like you haven't added anything yet. Discover our collection
              and find something you love.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Explore Products
            </Link>
          </section>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-3">
            {/* Cart items */}
            <section className="space-y-4 lg:col-span-2">
              {cartItems.map((item) => {
                const quantity = Number(item.quantity ?? 1);
                const price = Number(item.price ?? 0);

                return (
                  <article
                    key={item._id}
                    className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row">
                      {/* Product image */}
                      <Link
                        to={`/products/${item._id}`}
                        className="block shrink-0 self-start"
                        aria-label={`View ${item.name}`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-36 w-full rounded-xl bg-gray-50 object-contain p-2 sm:h-32 sm:w-32"
                        />
                      </Link>

                      {/* Product information */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                            {item.category || "Product"}
                          </p>

                          <Link
                            to={`/products/${item._id}`}
                            className="mt-1 block text-lg font-bold transition hover:text-blue-600"
                          >
                            {item.name}
                          </Link>

                          <p className="mt-2 text-sm text-gray-500">
                            Unit price: {formatPrice(price)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4">
                          {/* Quantity controls */}
                          <div className="inline-flex items-center rounded-xl border border-gray-200">
                            <button
                              type="button"
                              onClick={() => updateQty(item._id, quantity - 1)}
                              disabled={quantity <= 1}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="rounded-l-xl px-3 py-2 text-lg transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              −
                            </button>

                            <span
                              className="min-w-10 px-2 text-center text-sm font-semibold"
                              aria-live="polite"
                            >
                              {quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => updateQty(item._id, quantity + 1)}
                              disabled={
                                item.stock != null &&
                                quantity >= Number(item.stock)
                              }
                              aria-label={`Increase quantity of ${item.name}`}
                              className="rounded-r-xl px-3 py-2 text-lg transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              +
                            </button>
                          </div>

                          <div className="flex items-center gap-4">
                            <p className="font-bold text-gray-900">
                              {formatPrice(price * quantity)}
                            </p>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item._id)}
                              aria-label={`Remove ${item.name} from cart`}
                              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="19"
                                height="19"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M3 6h18" />
                                <path d="M8 6V4h8v2" />
                                <path d="m19 6-1 14H6L5 6" />
                                <path d="M10 11v5M14 11v5" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-xl px-2 py-3 font-semibold text-blue-600 transition hover:text-blue-800"
              >
                <span aria-hidden="true">←</span>
                Continue shopping
              </Link>
            </section>

            {/* Order summary */}
            <OrderSummary
              cartTotal={cartTotal}
              cartCount={cartCount}
              shippingPrice={null}
              onCheckout={() => navigate("/checkout")}
            />
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
