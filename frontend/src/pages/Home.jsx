import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductCard from "../components/ProductCard";

const benefits = [
  {
    icon: "✦",
    title: "Quality Products",
    description: "Thoughtfully selected products for everyday living.",
  },
  {
    icon: "♡",
    title: "Made for You",
    description: "Discover products that match your personal style.",
  },
  {
    icon: "↗",
    title: "Easy Shopping",
    description: "A simple, smooth, and enjoyable shopping experience.",
  },
];

const categories = [
  {
    name: "Electronics",
    subtitle: "Smart picks for modern life",
    icon: "⌘",
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "Fashion",
    subtitle: "Everyday style, elevated",
    icon: "✧",
    color: "bg-purple-50 text-purple-600",
  },
  {
    name: "Accessories",
    subtitle: "The finishing touches",
    icon: "◇",
    color: "bg-amber-50 text-amber-600",
  },
];

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchProducts() {
      try {
        const data = await getProducts({ page: 1, limit: 4 });

        if (!cancelled) {
          setProducts(data.products ?? []);
        }
      } catch (error) {
        console.error("Failed to load featured products:", error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-gray-100 text-gray-800">
      {" "}
      {/* Hero */}{" "}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
        {" "}
        <div className="relative isolate overflow-hidden rounded-3xl bg-blue-600 px-6 py-14 text-white shadow-xl sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          {" "}
          <div className="absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full bg-white/10 blur-sm" />{" "}
          <div className="absolute -bottom-36 right-1/4 -z-10 h-72 w-72 rounded-full bg-blue-400/30 blur-sm" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-blue-50">
              <span className="h-2 w-2 rounded-full bg-blue-200" />
              Your next favorite is waiting
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Good finds.
              <br />
              <span className="text-blue-200">Great feeling.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
              Discover everyday essentials and exciting finds, all in one place.
              Shopping for something special starts right here.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="rounded-xl bg-white px-6 py-3.5 font-bold text-blue-600 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                Explore products <span aria-hidden="true">→</span>
              </Link>

              <Link
                to="/products"
                className="rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 font-semibold text-white transition hover:bg-white/20"
              >
                Browse collection
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-blue-100">
              <span>✓ Easy browsing</span>
              <span>✓ Curated collection</span>
              <span>✓ Simple shopping</span>
            </div>
          </div>
          {/* Decorative shopping illustration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 right-8 hidden h-64 w-64 items-center justify-center rounded-full border border-white/15 bg-white/10 lg:flex"
          >
            <div className="flex h-44 w-44 rotate-6 items-center justify-center rounded-[2rem] bg-white text-8xl shadow-2xl">
              🛍️
            </div>
            <div className="absolute -left-3 top-8 flex h-16 w-16 -rotate-12 items-center justify-center rounded-2xl bg-blue-300 text-3xl shadow-lg">
              ✦
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl text-blue-600 shadow-lg">
              ♡
            </div>
          </div>
        </div>
      </section>
      {/* Benefits */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
        {benefits.map((benefit) => (
          <div
            key={benefit.title}
            className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-600">
              {benefit.icon}
            </div>
            <div>
              <h2 className="font-bold">{benefit.title}</h2>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                {benefit.description}
              </p>
            </div>
          </div>
        ))}
      </section>
      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Find your favorites
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              Shop by category
            </h2>
            <p className="mt-3 text-gray-500">
              A little something for every part of your life.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden shrink-0 font-semibold text-blue-600 hover:text-blue-700 sm:block"
          >
            All products →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="group flex min-h-48 items-center justify-between gap-4 overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
            >
              <div>
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${category.color}`}
                >
                  {category.icon}
                </span>
                <h3 className="mt-5 text-xl font-extrabold">{category.name}</h3>
                <p className="mt-2 text-sm text-gray-500">
                  {category.subtitle}
                </p>
                <span className="mt-4 inline-block font-semibold text-blue-600 transition group-hover:translate-x-1">
                  Explore <span aria-hidden="true">→</span>
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`text-6xl opacity-70 transition duration-300 group-hover:scale-110 ${category.color.split(" ")[1]}`}
              >
                {category.icon}
              </span>
            </Link>
          ))}
        </div>

        <Link
          to="/products"
          className="mt-5 inline-block font-semibold text-blue-600 sm:hidden"
        >
          View all products →
        </Link>
      </section>
      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Handpicked for you
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              Featured finds
            </h2>
            <p className="mt-3 text-gray-500">
              Discover something worth adding to your collection.
            </p>
          </div>

          <Link
            to="/products"
            className="hidden shrink-0 font-semibold text-blue-600 hover:text-blue-700 sm:block"
          >
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-72 animate-pulse rounded-2xl border border-gray-200 bg-white"
              />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article
                key={product._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <ProductCard product={product} />
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
            <p className="font-semibold text-gray-700">
              Products will be here soon.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Explore the full collection to see what's available.
            </p>
          </div>
        )}

        <div className="mt-7 text-center sm:hidden">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Explore all products →
          </Link>
        </div>
      </section>
      {/* Closing banner */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white px-6 py-12 shadow-sm sm:px-12 lg:px-16">
          <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-blue-50" />
          <div className="relative flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Your next great find
              </span>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Make room for something good.
              </h2>
              <p className="mt-4 leading-7 text-gray-500">
                Browse the collection, find what you love, and make every
                purchase feel a little more special.
              </p>
            </div>

            <Link
              to="/products"
              className="shrink-0 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Start exploring →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
