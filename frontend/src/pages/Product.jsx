import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";

function Product() {  

  const [searchParams, setSearchParams] = useSearchParams();

  const [productData, setProductData] = useState({
    products: [],
    categories: [],
  });

  const [search, setSearch] = useState(searchParams.get("keyword") ?? "");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [category, setCategory] = useState(
    searchParams.get("category") ?? "All",
  );
  const [page, setPage] = useState(
    Math.max(1, Number(searchParams.get("page")) || 1),
  );
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
  });
  const limit = 6;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getProducts({
          keyword: debouncedSearch,
          category: category === "All" ? "" : category,
          page,
          limit,
        });

        if (cancelled) return;

        setProductData({
          products: data.products,
          categories: data.categories,
        });

        setPagination({
          currentPage: data.currentPage,
          totalPages: data.totalPages,
          totalProducts: data.totalProducts,
        });
      } catch (err) {
        if (!cancelled) {
          console.error("Failed to fetch products:", err);
          setError("Unable to load products. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, [debouncedSearch, category, page]);

  const categories = useMemo(
    () => ["All", ...productData.categories.filter(Boolean)],
    [productData.categories],
  );

  // Synchronize the URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();

    if (search.trim()) {
      params.set("keyword", search.trim());
    }

    if (category !== "All") {
      params.set("category", category);
    }

    if (page > 1) {
      params.set("page", String(page));
    }

    setSearchParams(params, { replace: true });
  }, [search, category, page, setSearchParams]);

  // debounced
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Loading State */}
      {loading && (
        <div className="py-12 text-center" role="status">
          <p className="text-lg font-semibold text-gray-600">
            Loading products...
          </p>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div
          className="rounded-xl bg-red-50 p-5 text-center text-red-600"
          role="alert"
        >
          <p>{error}</p>
          <button
            // onClick={fetchProducts}
            disabled={loading}
            className="mt-3 rounded-lg bg-red-600 px-4 py-2
    text-white disabled:cursor-not-allowed
    disabled:opacity-50"
          >
            {loading ? "Retrying..." : "Try Again"}
          </button>
        </div>
      )}

      {!loading && !error && (
        <main className="mx-auto max-w-7xl px-5 py-10">
          {/* Hero */}
          <section className="relative overflow-hidden rounded-3xl bg-blue-600 px-7 py-14 text-white shadow-xl sm:px-12 sm:py-16">
            <div className="relative z-10 max-w-xl">
              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium">
                Discover our collection
              </span>

              <h2 className="mt-6 text-4xl font-extrabold leading-tight sm:text-6xl">
                Find Your
                <br />
                Next Favorite.
              </h2>

              <p className="mt-5 max-w-md leading-7 text-blue-100">
                Explore quality products designed for your everyday lifestyle.
                Find something special just for you.
              </p>

              <button
                onClick={() =>
                  document.getElementById("products")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="mt-7 rounded-xl bg-white px-6 py-3 font-bold text-blue-600 transition hover:bg-blue-50"
              >
                Explore Products →
              </button>
            </div>

            <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/10" />
            <div className="absolute -bottom-32 right-32 h-64 w-64 rounded-full bg-white/10" />
          </section>

          {/* Heading */}
          <section className="mb-7 mt-12">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Handpicked for you
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              Our Products
            </h2>
            <p className="mt-3 text-gray-500">
              Discover products you'll love, all in one place.
            </p>
          </section>

          {/* Search */}
          <section className="mb-8 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 lg:max-w-sm"
              />

              <div className="flex flex-wrap gap-2">
                {categories.map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setCategory(item);
                      setPage(1);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      category === item
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Products Grid */}
          <section
            id="products"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {productData.products.map((product) => (
              <article
                key={product._id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <ProductCard product={product} />
              </article>
            ))}
          </section>

          {/* Pagination */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => setPage((prev) => prev - 1)}
              disabled={pagination.currentPage <= 1 || loading}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white
      disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>

            <span className="font-medium">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>

            <button
              onClick={() => setPage((prev) => prev + 1)}
              disabled={
                pagination.currentPage >= pagination.totalPages || loading
              }
              className="rounded-lg bg-blue-600 px-4 py-2 text-white
      disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>

          <p className="mt-3 text-center text-sm text-gray-500">
            Total products: {pagination.totalProducts}
          </p>

          {/* if server dont have data */}
          {productData.products.length === 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
              <h3 className="text-xl font-bold">No products found</h3>
              <p className="mt-2 text-gray-500">
                Try another search or category.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Bottom Banner */}
          <section className="mt-12 flex flex-col justify-between gap-5 rounded-2xl border border-blue-100 bg-white p-7 shadow-sm sm:flex-row sm:items-center sm:p-9">
            <div>
              <h2 className="text-2xl font-extrabold">Shopping made simple.</h2>
              <p className="mt-2 text-gray-500">
                Find your favorites and enjoy discovering something new.
              </p>
            </div>

            <span className="w-fit rounded-xl bg-blue-50 px-5 py-3 font-semibold text-blue-600">
              Quality meets style.
            </span>
          </section>
        </main>
      )}
    </div>
  );
}

export default Product;
