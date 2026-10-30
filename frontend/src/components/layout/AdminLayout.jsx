
import { Outlet, NavLink, Link } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/admin-dashboard", icon: "📊" },
  { name: "All Products", path: "/admin-dashboard/products", icon: "📦" },
  { name: "Add Product", path: "/admin-dashboard/products/add", icon: "➕" },
  { name: "All Users", path: "/admin-dashboard/users", icon: "👥" },
  { name: "All Orders", path: "/admin-dashboard/orders", icon: "🛒" },
];

function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-100 md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-white shadow-md md:min-h-screen md:w-64">
        <div className="border-b p-6">
          <Link to="/dashboard"
            className="text-2xl font-extrabold text-blue-600">
            Shop Admin
          </Link>
        </div>

        <nav className="space-y-2 p-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white shadow"
                    : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <span>{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="border-t p-4">
          <Link to="/"
            className="block rounded-xl px-4 py-3 text-gray-600 hover:bg-gray-100">
            ← Back to Store
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between bg-white px-6 py-5 shadow-sm">
          <h1 className="text-xl font-bold text-gray-800">
            Admin Panel
          </h1>
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
            Administrator
          </span>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
