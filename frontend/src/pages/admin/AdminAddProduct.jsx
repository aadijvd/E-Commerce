import { useState } from "react";
import { Link } from "react-router-dom";
import {
  createProduct,
  getDescription,
} from "../../services/adminProductService";

const initialForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  image: "",
  stock: "",
};

const AdminAddProduct = () => {
  const [productData, setProductData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProductData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const name = productData.name.trim();
    const description = productData.description.trim();
    const category = productData.category.trim();
    const image = productData.image.trim();
    const price = Number(productData.price);
    const stock = Number(productData.stock);

    if (!name || !description || !category || !image) {
      setError("Please complete all product fields.");
      return;
    }

    if (productData.price === "" || !Number.isFinite(price) || price < 0) {
      setError("Please enter a valid, non-negative price.");
      return;
    }

    if (productData.stock === "" || !Number.isInteger(stock) || stock < 0) {
      setError("Stock must be a non-negative whole number.");
      return;
    }

    const payload = {
      name,
      description,
      price,
      category,
      image,
      stock,
    };

    try {
      setSubmitting(true);

      await createProduct(payload);

      setSuccess("Your product has been created successfully!");
      setProductData(initialForm);
    } catch (err) {
      console.error("Failed to create product:", err);

      setError(
        err.response?.data?.message ||
          "Unable to create the product. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const generateDescription = async () => {
    if (!productData.name.trim() || !productData.category.trim()) {
      setError("Please enter product name and category first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await getDescription({
        name: productData.name,
        category: productData.category,
        price: productData.price,
      });

      setProductData((prev) => ({
        ...prev,
        description: data.description,
      }));
    } catch (error) {
      console.error("Failed to generate description:", error);

      setError(
        error.response?.data?.message ||
          "Failed to generate description. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {" "}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {" "}
        {/* Page heading */}{" "}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {" "}
          <div>
            {" "}
            <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
              {" "}
              <Link to="/admin" className="transition hover:text-blue-600">
                {" "}
                Admin Dashboard{" "}
              </Link>{" "}
              <span>/</span>{" "}
              <span className="font-medium text-blue-600">
                {" "}
                Add Product{" "}
              </span>{" "}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Add a new product
            </h1>
            <p className="mt-2 text-gray-500">
              Bring something new to your collection.
            </p>
          </div>
          <Link
            to="/admin/products"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-gray-700 shadow-sm transition hover:border-blue-200 hover:text-blue-600"
          >
            <span aria-hidden="true">←</span>
            Back to products
          </Link>
        </div>
        {/* Hero banner */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-blue-600 px-6 py-8 text-white shadow-lg sm:px-10 sm:py-10">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-28 right-1/4 h-56 w-56 rounded-full bg-blue-400/30" />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-50">
              <span>✦</span>
              Product management
            </span>

            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
              Every great collection starts with one product.
            </h2>

            <p className="mt-3 max-w-xl leading-7 text-blue-100">
              Add your product details below. A clear name, accurate pricing,
              and a great image help customers discover your collection.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="absolute right-10 top-1/2 hidden -translate-y-1/2 rotate-6 text-8xl opacity-20 lg:block"
          >
            +
          </div>
        </section>
        {/* Alerts */}
        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <span className="text-lg">!</span>
            <p>{error}</p>
          </div>
        )}
        {success && (
          <div
            role="status"
            className="mb-6 flex flex-col gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-800 sm:flex-row sm:items-center sm:justify-between"
          >
            <p>✓ {success}</p>
            <Link
              to="/admin/products"
              className="font-bold underline underline-offset-4"
            >
              View products
            </Link>
          </div>
        )}
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Form card */}
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
          >
            <div className="border-b border-gray-100 px-6 py-6 sm:px-8">
              <h2 className="text-xl font-extrabold">Product information</h2>
              <p className="mt-1 text-sm text-gray-500">
                Enter the details customers will see.
              </p>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              {/* Product name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Product name <span className="text-red-500">*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={productData.name}
                  onChange={handleChange}
                  placeholder="e.g. Classic Sports Car"
                  maxLength={150}
                  required
                  disabled={submitting}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                />
              </div>

              {/* Description */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="description"
                    className="block text-sm font-bold text-gray-700"
                  >
                    Description <span className="text-red-500">*</span>
                  </label>

                  <span className="text-xs text-gray-400">
                    {productData.description.length}/2000
                  </span>
                </div>

                <textarea
                  id="description"
                  name="description"
                  value={productData.description}
                  onChange={handleChange}
                  placeholder="Describe the product, you can also get this by providing name and category and clicking the button below."
                  rows={5}
                  maxLength={2000}
                  required
                  disabled={submitting}
                  className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={generateDescription}
                  disabled={
                    loading ||
                    submitting ||
                    !productData.name.trim() ||
                    !productData.category.trim()
                  }
                  className="mt-2 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Generating...
                    </>
                  ) : (
                    <>✨ Generate with AI</>
                  )}
                </button>
              </div>

              {/* Category */}
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Category <span className="text-red-500">*</span>
                </label>

                <input
                  id="category"
                  name="category"
                  type="text"
                  value={productData.category}
                  onChange={handleChange}
                  placeholder="e.g. cars, electronics, clothing"
                  maxLength={100}
                  required
                  disabled={submitting}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Use the same category names as your existing products.
                </p>
              </div>

              {/* Price and stock */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="price"
                    className="mb-2 block text-sm font-bold text-gray-700"
                  >
                    Price <span className="text-red-500">*</span>
                  </label>

                  <div className="flex overflow-hidden rounded-xl border border-gray-200 bg-gray-50 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50">
                    <span className="flex items-center border-r border-gray-200 px-3 text-sm font-bold text-gray-500">
                      $
                    </span>

                    <input
                      id="price"
                      name="price"
                      type="number"
                      value={productData.price}
                      onChange={handleChange}
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      required
                      disabled={submitting}
                      className="min-w-0 flex-1 bg-transparent px-3 py-3 outline-none placeholder:text-gray-400 disabled:opacity-60"
                    />
                  </div>

                  <p className="mt-2 text-xs text-gray-500">
                    Enter your product price.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="stock"
                    className="mb-2 block text-sm font-bold text-gray-700"
                  >
                    Stock quantity <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="stock"
                    name="stock"
                    type="number"
                    value={productData.stock}
                    onChange={handleChange}
                    placeholder="e.g. 25"
                    min="0"
                    step="1"
                    required
                    disabled={submitting}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                  />

                  <p className="mt-2 text-xs text-gray-500">
                    Available units in inventory.
                  </p>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label
                  htmlFor="image"
                  className="mb-2 block text-sm font-bold text-gray-700"
                >
                  Product image URL <span className="text-red-500">*</span>
                </label>

                <input
                  id="image"
                  name="image"
                  type="url"
                  value={productData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/product-image.jpg"
                  required
                  disabled={submitting}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:opacity-60"
                />

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Paste a publicly accessible image URL.
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
                <Link
                  to="/admin/products"
                  className="rounded-xl border border-gray-200 px-6 py-3 text-center font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {submitting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating product...
                    </>
                  ) : (
                    <>
                      <span aria-hidden="true">+</span>
                      Create product
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Preview and tips */}
          <aside className="space-y-6">
            <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-5">
                <h2 className="font-extrabold">Product preview</h2>
                <p className="mt-1 text-sm text-gray-500">
                  A quick look at your product details.
                </p>
              </div>

              <div className="p-5">
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-gray-100">
                  {productData.image.trim() ? (
                    <img
                      src={productData.image.trim()}
                      alt={productData.name || "Product preview"}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      onLoad={(e) => {
                        e.currentTarget.style.display = "block";
                      }}
                    />
                  ) : (
                    <div className="text-center text-gray-400">
                      <span className="text-5xl">▧</span>
                      <p className="mt-2 text-sm font-medium">Image preview</p>
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
                    {productData.category.trim() || "Category"}
                  </span>

                  <h3 className="mt-3 break-words text-lg font-extrabold">
                    {productData.name.trim() || "Your product name"}
                  </h3>

                  <p className="mt-2 line-clamp-3 min-h-12 break-words text-sm leading-6 text-gray-500">
                    {productData.description.trim() ||
                      "Your product description will appear here."}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <span className="text-xl font-extrabold text-blue-600">
                      {productData.price !== "" &&
                      Number.isFinite(Number(productData.price)) &&
                      Number(productData.price) >= 0
                        ? `$${Number(productData.price).toLocaleString(
                            undefined,
                            { maximumFractionDigits: 2 },
                          )}`
                        : "$0.00"}
                    </span>

                    <span className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600">
                      Stock: {productData.stock || "0"}
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-blue-100 bg-blue-50 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl text-blue-600 shadow-sm">
                ✦
              </div>

              <h2 className="mt-4 font-extrabold text-gray-800">
                Tips for a great listing
              </h2>

              <ul className="mt-3 space-y-3 text-sm leading-6 text-gray-600">
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">✓</span>
                  Choose a clear, descriptive product name.
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">✓</span>
                  Describe the product accurately.
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">✓</span>
                  Double-check your price and stock quantity.
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-blue-600">✓</span>
                  Use a reliable, publicly accessible image URL.
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default AdminAddProduct;
