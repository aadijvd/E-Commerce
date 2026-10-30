import { useEffect, useState } from "react";
import {
  getAllOrders,
  updateOrderStatus,
} from "../../services/adminOrderService";

const ORDER_STATUSES = ["Pending", "Processing", "Shipped", "Delivered"];

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllOrders();
      setOrders(data.orders ?? data ?? []);
    } catch (err) {
      console.error("Fetch orders error:", err);
      setError("Failed to load orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const handleStatusChange = async (orderId, status) => {
    try {
      setUpdatingId(orderId);
      setError("");
      await updateOrderStatus(orderId, status);
      
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, orderStatus:status, } : order,
        ),
      );
    } catch (err) {
      console.error("Update order status error:", err);

      setError(err.response?.data?.message || "Failed to update order status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Status colors
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";

      case "processing":
        return "bg-blue-100 text-blue-700";

      case "shipped":
        return "bg-purple-100 text-purple-700";

      case "delivered":
        return "bg-green-100 text-green-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
          Store Management
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-gray-800">
          All Orders
        </h1>

        <p className="mt-2 text-gray-500">
          Manage customer orders and update their delivery status.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Orders</p>
          <h2 className="mt-2 text-3xl font-extrabold text-blue-600">
            {orders.length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pending</p>
          <h2 className="mt-2 text-3xl font-extrabold text-yellow-600">
            {orders.filter((o) => o.orderStatus?.toLowerCase() === "pending").length}
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Processing</p>
          <h2 className="mt-2 text-3xl font-extrabold text-blue-600">
            {
              orders.filter((o) => o.orderStatus?.toLowerCase() === "processing")
                .length
            }
          </h2>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Delivered</p>
          <h2 className="mt-2 text-3xl font-extrabold text-green-600">
            {
              orders.filter((o) => o.orderStatus?.toLowerCase() === "delivered")
                .length
            }
          </h2>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
          {error}

          <button onClick={fetchOrders} className="ml-3 font-bold underline">
            Retry
          </button>
        </div>
      )}

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold text-gray-800">Order Management</h2>

          <p className="mt-1 text-sm text-gray-500">
            {orders.length} total orders
          </p>
        </div>

        {loading ? (
          <div className="space-y-4 p-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-14 animate-pulse rounded-xl bg-gray-100"
              />
            ))}
          </div>
        ) : orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Update Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition hover:bg-blue-50/40"
                  >
                    {/* Order ID */}
                    <td className="whitespace-nowrap px-6 py-5 font-bold text-gray-800">
                      #{order._id?.slice(-8).toUpperCase()}
                    </td>

                    {/* Customer */}
                    <td className="whitespace-nowrap px-6 py-5">
                      <p className="font-semibold text-gray-800">
                        {order.user?.name ||
                          order.shippingAddress?.fullName ||
                          "Customer"}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {order.user?.email || ""}
                      </p>
                    </td>

                    {/* Date */}
                    <td className="whitespace-nowrap px-6 py-5 text-gray-600">
                      {formatDate(order.createdAt)}
                    </td>

                    {/* Total */}
                    <td className="whitespace-nowrap px-6 py-5 font-bold text-gray-800">
                      $
                      {Number(
                        order.totalPrice ?? order.totalAmount ?? 0,
                      ).toLocaleString()}
                    </td>

                    {/* Current Status */}
                    <td className="whitespace-nowrap px-6 py-5">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(
                          order.orderStatus,
                        )}`}
                      >
                        {order.orderStatus || "Pending"}
                      </span>
                    </td>

                    {/* Update Status */}
                    <td className="whitespace-nowrap px-6 py-5">
                      <select
                        value={order.orderStatus || "Pending"}
                        disabled={updatingId === order._id}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className="rounded-xl border border-gray-200 bg-white px-3 py-2 font-semibold text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:opacity-50"
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>

                      {updatingId === order._id && (
                        <span className="ml-2 text-xs text-blue-600">
                          Updating...
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <div className="text-5xl">📦</div>

            <h3 className="mt-4 text-xl font-bold text-gray-800">
              No Orders Found
            </h3>

            <p className="mt-2 text-gray-500">
              Customer orders will appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminOrders;
