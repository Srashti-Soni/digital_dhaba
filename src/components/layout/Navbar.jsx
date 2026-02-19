import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { user, role, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const commonLinks = (
    <>
      <Link to="/" className="hover:text-blue-300 text-sm">
        Home
      </Link>

      <Link to="/restaurants" className="hover:text-blue-300 text-sm">
        Restaurants
      </Link>

      <Link to="/cart" className="hover:text-blue-300 text-sm">
        Cart
      </Link>

      <Link to="/orders" className="hover:text-blue-300 text-sm">
        Orders
      </Link>

      {user && (
        <Link to="/profile" className="hover:text-blue-300 text-sm">
          Profile
        </Link>
      )}

      {role === "ADMIN" && (
        <Link to="/admin" className="hover:text-blue-300 text-sm">
          Admin
        </Link>
      )}
    </>
  );

  return (
    <nav className="bg-gray-900 text-white">
      {/* Top Bar */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-lg font-semibold tracking-tight">
          FoodApp
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4">
          {commonLinks}

          {user ? (
            <button
              onClick={logout}
              className="text-xs bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
            >
              Logout
            </button>
          ) : (
            <div className="flex gap-2">
              <Link
                to="/login"
                className="text-xs bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="text-xs bg-green-600 hover:bg-green-700 px-3 py-1 rounded"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded hover:bg-gray-800"
          onClick={() => setOpen((prev) => !prev)}
        >
          <div className="space-y-1">
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-gray-800 px-4 pb-3 space-y-3">

          <div className="flex flex-col gap-2">
            {commonLinks}
          </div>

          <div className="pt-2">

            {user ? (
              <button
                onClick={logout}
                className="text-xs bg-red-600 hover:bg-red-700 px-3 py-1 rounded w-full"
              >
                Logout
              </button>
            ) : (
              <div className="flex flex-col gap-2">

                <Link
                  to="/login"
                  className="text-xs bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-center"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="text-xs bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-center"
                >
                  Register
                </Link>

              </div>
            )}

          </div>
        </div>
      )}
    </nav>
  );
}
