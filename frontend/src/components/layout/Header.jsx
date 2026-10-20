import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Header() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  // Active navigation link styling
  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-gray-600 hover:bg-blue-50 hover:text-blue-700"
    }`;

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Check authentication
  const isLoggedIn = Boolean(user && token);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-xl font-extrabold text-white shadow-md">
            E
          </div>

          <span className="text-lg font-extrabold tracking-tight text-gray-900 sm:text-xl">
            Ecommerce <span className="text-blue-600">Shop</span>
          </span>
        </Link>

        {/* Main Navigation */}
        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>

          {isLoggedIn && (
            <NavLink to="/my-order" className={navLinkClass}>
              My Orders
            </NavLink>
          )}
        </nav>
        
        {/* Authentication Actions */}
        <div className="flex shrink-0 items-center gap-2">
          {isLoggedIn ? (
            <>
              {/* User Information */}
              <div className="hidden items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 sm:flex">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                  {(user.name || user.email || "U").charAt(0).toUpperCase()}
                </div>

                <div className="max-w-28">
                  <p className="truncate text-sm font-semibold text-gray-800">
                    {user.name || "My Account"}
                  </p>

                  <p className="text-xs text-green-600">Logged in</p>
                </div>
              </div>

              {/* Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:border-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Login Button */}
              <Link
                to="/login"
                className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Login
              </Link>

              {/* Register Button */}
              <Link
                to="/register"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
