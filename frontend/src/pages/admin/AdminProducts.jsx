
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import { deleteProduct } from "../../services/adminProductService";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProducts({ page: 1, limit: 10 });

      setProducts(data.products ?? []);
    } catch (err) {
      console.error("Products fetch error:", err);
      setError("Failed to load products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      await deleteProduct(id);

      setProducts((prev) =>
        prev.filter((product) => product._id !== id)
      );
    } catch (err) {
      console.error("Delete product error:", err);
      alert("Failed to delete product. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  // Search products
  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(search.toLowerCase()) ||
    product.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Store Management
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-gray-800">
            All Products
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your products, prices and inventory.
          </p>
        </div>

        <Link
          to="/admin-dashboard/products/add"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700"
        >
          <span className="text-xl">+</span>
          Add Product
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Products</p>
          <h2 className="mt-2 text-3xl font-extrabold text-blue-600">
            {products.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">In Stock</p>
          <h2 className="mt-2 text-3xl font-extrabold text-green-600">
            {products.filter((p) => Number(p.stock) > 0).length}
          </h2>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Out of Stock</p>
          <h2 className="mt-2 text-3xl font-extrabold text-red-600">
            {products.filter((p) => Number(p.stock) <= 0).length}
          </h2>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-bold text-gray-800">
            Product Inventory
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {filteredProducts.length} products found
          </p>
        </div>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:max-w-xs"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
          {error}
          <button
            onClick={fetchProducts}
            className="ml-3 font-bold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Products Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        {loading ? (
          <div className="space-y-4 p-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-16 animate-pulse rounded-xl bg-gray-100"
              />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="transition hover:bg-blue-50/40"
                  >

                    {/* Product */}
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-3">

                        <img
                          src={
                            product.images?.[0]?.url ||
                            product.image ||
                            "https://placehold.co/80x80?text=Product"
                          }
                          alt={product.name}
                          className="h-14 w-14 rounded-xl border border-gray-200 object-cover"
                        />

                        <div>
                          <p className="font-bold text-gray-800">
                            {product.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            ID: {product._id?.slice(-8)}
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* Category */}
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                      {product.category || "N/A"}
                    </td>

                    {/* Price */}
                    <td className="whitespace-nowrap px-6 py-4 font-bold text-gray-800">
                      ${Number(product.price || 0).toLocaleString()}
                    </td>

                    {/* Stock */}
                    <td className="whitespace-nowrap px-6 py-4 text-gray-600">
                      {product.stock ?? 0}
                    </td>

                    {/* Status */}
                    <td className="whitespace-nowrap px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          Number(product.stock) > 0
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {Number(product.stock) > 0
                          ? "In Stock"
                          : "Out of Stock"}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center justify-center gap-2">

                        <Link
                          to={`/admin-dashboard/products/edit/${product._id}`}
                          title="Edit Product"
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                        >
                          ✏️
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleDelete(product._id)}
                          disabled={deletingId === product._id}
                          title="Delete Product"
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {deletingId === product._id ? "..." : "🗑️"}
                        </button>

                      </div>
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
              No products found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another search or add a new product.
            </p>

            <Link
              to="/dashboard/products/add"
              className="mt-5 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Add Product
            </Link>
          </div>
        )}

      </div>

    </div>
  );
}

export default AdminProducts;
