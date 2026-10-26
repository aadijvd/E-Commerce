
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders } from "../services/orderService";

function formatPrice(price) {
  return `Rs. ${Number(price ?? 0).toLocaleString("en-PK", {
    maximumFractionDigits: 2,
  })}`;
}

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getStatusStyles(status) {
  switch (String(status ?? "").toLowerCase()) {
    case "delivered":
      return "bg-green-100 text-green-700";

    case "shipped":
      return "bg-blue-100 text-blue-700";

    case "cancelled":
      return "bg-red-100 text-red-700";

    case "pending":
      return "bg-amber-100 text-amber-700";

    case "processing":
      return "bg-purple-100 text-purple-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchOrders() {
      try {
        setLoading(true);
        setError("");

        // Change this URL if your backend uses a different route.
        const data = await getOrders();

        const orderList = Array.isArray(data)
          ? data
          : data.orders;

        if (!Array.isArray(orderList)) {
          throw new Error("The server returned an invalid orders response.");
        }

        if (!cancelled) {
          setOrders(orderList);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load your orders."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, []);

  

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 text-gray-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Page heading */}
        <div className="mb-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            <span aria-hidden="true">←</span>
            Continue shopping
          </Link>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            My Orders
          </h1>

          <p className="mt-2 text-gray-500">
            Track your purchases and review your order details.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
            <p className="mt-4 text-gray-500">
              Loading your orders...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <section
            role="alert"
            className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm"
          >
            <div className="text-4xl" aria-hidden="true">⚠️</div>

            <h2 className="mt-4 text-xl font-bold">
              Couldn't load your orders
            </h2>

            <p className="mt-2 text-sm text-red-600">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Try again
            </button>
          </section>
        )}

        {/* Empty state */}
        {!loading && !error && orders.length === 0 && (
          <section className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-4xl">
              📦
            </div>

            <h2 className="mt-6 text-2xl font-bold">
              No orders yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-gray-500">
              Once you place an order, it will appear here so you can
              review its status and details.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Explore Products
            </Link>
          </section>
        )}

        {/* Orders list */}
        {!loading && !error && orders.length > 0 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                {orders.length} {orders.length === 1 ? "order" : "orders"}
              </p>
            </div>

            {orders.map((order) => {
              const isExpanded = expandedOrder === order._id;
              const status = order.orderStatus || "pending";

              return (
                <article
                  key={order._id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                >
                  {/* Order header */}
                  <div className="flex flex-col gap-4 p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                          Order ID
                        </p>

                        <p className="mt-1 break-all font-bold">
                          #{order._id}
                        </p>

                        <p className="mt-2 text-sm text-gray-500">
                          Placed on {formatDate(order.createdAt)}
                        </p>
                      </div>

                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold capitalize ${getStatusStyles(status)}`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4 sm:grid-cols-3">
                      <div>
                        <p className="text-sm text-gray-500">Items</p>
                        <p className="mt-1 font-semibold">
                          {(order.orderItems || []).reduce(
                            (sum, item) => sum + Number(item.quantity || 0),
                            0
                          )}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500">Payment</p>
                        <p className="mt-1 font-semibold">
                          {order.paymentMethod || "Not specified"}
                        </p>
                      </div>

                      <div className="col-span-2 sm:col-span-1">
                        <p className="text-sm text-gray-500">Total</p>
                        <p className="mt-1 text-lg font-extrabold text-blue-600">
                          {formatPrice(order.totalPrice)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedOrder(isExpanded ? null : order._id)
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold transition hover:bg-gray-50"
                    >
                      {isExpanded ? "Hide order details" : "View order details"}
                      <span aria-hidden="true">
                        {isExpanded ? "↑" : "↓"}
                      </span>
                    </button>
                  </div>

                  {/* Expandable details */}
                  {isExpanded && (
                    <div className="border-t border-gray-200 bg-gray-50 p-5 sm:p-6">
                      <h3 className="font-bold">Ordered products</h3>

                      <div className="mt-4 space-y-4">
                        {(order.orderItems || []).map((item, index) => (
                          <div
                            key={item._id || `${item.product}-${index}`}
                            className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-3"
                          >
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.name || "Product"}
                                className="h-16 w-16 rounded-lg bg-gray-50 object-contain p-1"
                              />
                            ) : (
                              <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100 text-2xl">
                                📦
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <p className="font-semibold">
                                {item.name || "Product"}
                              </p>

                              <p className="mt-1 text-sm text-gray-500">
                                {formatPrice(item.price)} × {item.quantity}
                              </p>
                            </div>

                            <p className="shrink-0 text-sm font-bold">
                              {formatPrice(
                                Number(item.price || 0) *
                                  Number(item.quantity || 0)
                              )}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 border-t border-gray-200 pt-5">
                        <h3 className="font-bold">Shipping address</h3>

                        <div className="mt-3 text-sm leading-6 text-gray-600">
                          <p>{order.shippingAddress?.fullName}</p>
                          <p>{order.shippingAddress?.address}</p>
                          <p>
                            {[
                              order.shippingAddress?.city,
                              order.shippingAddress?.postalCode,
                            ]
                              .filter(Boolean)
                              .join(", ")}
                          </p>
                          <p>{order.shippingAddress?.country}</p>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4">
                        <span className="font-semibold">
                          Order total
                        </span>
                        <span className="text-xl font-extrabold text-blue-600">
                          {formatPrice(order.totalPrice)}
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyOrders;
