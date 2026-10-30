


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Import your services (adjust names if needed)
import { getProducts } from "../../services/productService";
import { getAllOrders } from "../../services/adminOrderService";

function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    revenue: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchDashboardData() {
      try {
        setLoading(true);
        setError("");

        const [productData, orderData] =
          await Promise.all([
            getProducts({ page: 1, limit: 10 }),
            getAllOrders(),
          ]);

        if (cancelled) return;

        // Adjust these according to your API response structure
        const products = productData.products ?? [];
        const orders = orderData.orders ?? orderData ?? [];

        const revenue = orders
          .filter((order) => order.status === "delivered")
          .reduce(
            (total, order) => total + Number(order.totalAmount || 0),
            0
          );

        setStats({
          products: productData.total ?? products.length,
          orders: orderData.total ?? orders.length,
          revenue,
        });

        setRecentOrders(
          [...orders]
            .sort(
              (a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt)
            )
            .slice(0, 5)
        );
      } catch (err) {
        console.error("Dashboard error:", err);

        if (!cancelled) {
          setError("Unable to load dashboard data.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchDashboardData();

    return () => {
      cancelled = true;
    };
  }, []);

  const cards = [
    {
      title: "Total Products",
      value: stats.products,
      icon: "📦",
      color: "bg-blue-50 text-blue-600",
      link: "/admin-dashboard/products",
    },
    {
      title: "Total Orders",
      value: stats.orders,
      icon: "🛒",
      color: "bg-amber-50 text-amber-600",
      link: "/admin-dashboard/orders",
    },
    {
      title: "Total Revenue",
      value: `$${stats.revenue.toLocaleString()}`,
      icon: "💰",
      color: "bg-green-50 text-green-600",
      link: "/admin-dashboard/orders",
    },
  ];

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-36 animate-pulse rounded-2xl bg-white shadow-sm"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Overview
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-gray-800">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-500">
            Welcome back! Here's what's happening in your store.
          </p>
        </div>

        <Link
          to="/"
          className="rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-600 shadow-sm transition hover:bg-gray-50"
        >
          Visit Store →
        </Link>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.link}
            className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-gray-800">
                  {card.value}
                </h2>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${card.color}`}
              >
                {card.icon}
              </div>
            </div>

            <p className="mt-5 text-sm font-semibold text-blue-600">
              View details →
            </p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-5 text-xl font-extrabold text-gray-800">
          Quick Actions
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/admin-dashboard/products/add"
            className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-600">
              +
            </span>
            <div>
              <h3 className="font-bold text-gray-800">Add Product</h3>
              <p className="mt-1 text-sm text-gray-500">
                Add a new product to your store.
              </p>
            </div>
          </Link>

          {/* <Link
            to="/dashboard/users"
            className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-2xl">
              👥
            </span>
            <div>
              <h3 className="font-bold text-gray-800">Manage Users</h3>
              <p className="mt-1 text-sm text-gray-500">
                View and manage customers.
              </p>
            </div>
          </Link> */}

          <Link
            to="/admin-dashboard/orders"
            className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-2xl">
              🛒
            </span>
            <div>
              <h3 className="font-bold text-gray-800">Manage Orders</h3>
              <p className="mt-1 text-sm text-gray-500">
                Check and update customer orders.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Recent Orders */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
          <div>
            <h2 className="text-xl font-extrabold text-gray-800">
              Recent Orders
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest customer orders.
            </p>
          </div>

          <Link
            to="/admin-dashboard/orders"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            View all →
          </Link>
        </div>

        {recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-gray-800">
                      #{order._id.slice(-6)}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                      {order.user?.name ||
                        order.shippingAddress?.name ||
                        "Customer"}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 font-semibold text-gray-800">
                      ${Number(order.totalAmount || 0).toLocaleString()}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                          order.status === "delivered"
                            ? "bg-green-100 text-green-700"
                            : order.status === "cancelled"
                            ? "bg-red-100 text-red-700"
                            : order.status === "shipped"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {order.status || "Pending"}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-gray-500">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-10 text-center text-gray-500">
            No orders available yet.
          </div>
        )}
      </section>

    </div>
  );
}

export default Dashboard;
