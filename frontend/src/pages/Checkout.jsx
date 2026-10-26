import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import OrderSummary from "../components/OrderSummary";
import { createOrder } from "../services/orderService";

function Checkout() {
  const { user } = useAuth();
  const { cartItems, cartCount, cartTotal, clearCart } = useCart();
  const [placedOrder, setPlacedOrder] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [shippingAddress, setShippingAddress] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Pakistan",
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash On Delivery");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setShippingAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);

      const orderItems = cartItems.map((item) => ({
        product: item._id,
        quantity: Number(item.quantity),
      }));

      const orderData = {
        orderItems,
        shippingAddress,
        paymentMethod,
      };

      const data = await createOrder(orderData);

      if (!data?.order) {
        throw new Error("Order was not created successfully.");
      }
      clearCart();

      // If Navigate then navigate only after the backend confirms order creation.
      // this time with box confirmation
      setPlacedOrder({
        message: data.message,
        orderId: data.order._id,
      });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (cartItems.length === 0 && !placedOrder) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-xl rounded-2xl border bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold">Your cart is empty</h1>
          <p className="mt-3 text-gray-500">
            Add some products before checking out.
          </p>

          <Link
            to="/products"
            className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Browse Products
          </Link>
        </div>
      </main>
    );
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 text-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {placedOrder && (
          <section
            role="status"
            className="mb-8 rounded-2xl border border-green-200 bg-white p-8 text-center shadow-sm"
          >
            <div className="text-4xl" aria-hidden="true">
              ✓
            </div>

            <h2 className="mt-3 text-2xl font-bold text-green-700">
              {placedOrder.message}
            </h2>

            <p className="mt-3 text-sm text-gray-500">Your order ID:</p>

            <p className="mt-1 break-all font-bold text-gray-900">
              {placedOrder.orderId}
            </p>

            <Link
              to="/products"
              className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Continue Shopping
            </Link>
          </section>
        )}
        <Link
          to="/cart"
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          ← Back to cart
        </Link>

        <div className="mb-8 mt-5">
          <h1 className="text-3xl font-extrabold sm:text-4xl">Checkout</h1>
          <p className="mt-2 text-gray-500">
            Enter your delivery details to complete your order.
          </p>
        </div>

        {!placedOrder && (
          <div className="grid items-start gap-8 lg:grid-cols-3">
            <form
              id="checkout-form"
              onSubmit={handleSubmit}
              className="space-y-6 lg:col-span-2"
            >
              {/* Shipping address */}
              <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold">1. Shipping Address</h2>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="fullName" className="text-sm font-semibold">
                      Full name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      value={shippingAddress.fullName}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="text-sm font-semibold">
                      Street address
                    </label>
                    <input
                      id="address"
                      name="address"
                      value={shippingAddress.address}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="House number, street, area"
                      autoComplete="street-address"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="city" className="text-sm font-semibold">
                      City
                    </label>
                    <input
                      id="city"
                      name="city"
                      value={shippingAddress.city}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter your city"
                      autoComplete="address-level2"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="postalCode"
                      className="text-sm font-semibold"
                    >
                      Postal code
                    </label>
                    <input
                      id="postalCode"
                      name="postalCode"
                      value={shippingAddress.postalCode}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Enter postal code"
                      autoComplete="postal-code"
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="country" className="text-sm font-semibold">
                      Country
                    </label>
                    <input
                      id="country"
                      name="country"
                      value={shippingAddress.country}
                      onChange={handleChange}
                      className={inputClass}
                      autoComplete="country-name"
                      required
                    />
                  </div>
                </div>
              </section>

              {/* Payment method */}
              <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-bold">2. Payment Method</h2>

                <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash On Delivery"
                    checked={paymentMethod === "Cash On Delivery"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1 accent-blue-600"
                  />

                  <span>
                    <span className="block font-semibold">
                      Cash on Delivery
                    </span>
                    <span className="mt-1 block text-sm text-gray-500">
                      Pay when your order arrives.
                    </span>
                  </span>
                </label>
              </section>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {error}
                </div>
              )}
            </form>

            {/* Reusable order summary */}
            <OrderSummary
              cartTotal={cartTotal}
              cartCount={cartCount}
              shippingPrice={0}
              checkout
              loading={loading}
            />
          </div>
        )}
      </div>
    </main>
  );
}

export default Checkout;
