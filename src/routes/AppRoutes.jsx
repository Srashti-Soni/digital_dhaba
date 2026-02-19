import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Home from "../pages/user/Home";
import Restaurants from "../pages/user/Restaurants";
import RestaurantDetails from "../pages/user/RestaurantDetails";
import Foods from "../pages/user/Foods";
import Cart from "../pages/user/Cart";
import Orders from "../pages/user/Orders";
import Profile from "../pages/user/Profile";

import Dashboard from "../pages/admin/Dashboard";
import RestaurantsAdmin from "../pages/admin/RestaurantsAdmin";
import FoodsAdmin from "../pages/admin/FoodsAdmin";
import CategoriesAdmin from "../pages/admin/CategoriesAdmin";
import IngredientsAdmin from "../pages/admin/IngredientsAdmin";
import OrdersAdmin from "../pages/admin/OrdersAdmin";

import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* User Protected */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
      />

      <Route
        path="/restaurants"
        element={
          <PrivateRoute>
            <Restaurants />
          </PrivateRoute>
        }
      />

      <Route
        path="/restaurants/:id"
        element={
          <PrivateRoute>
            <RestaurantDetails />
          </PrivateRoute>
        }
      />

      <Route
        path="/foods/:id"
        element={
          <PrivateRoute>
            <Foods />
          </PrivateRoute>
        }
      />

      <Route
        path="/cart"
        element={
          <PrivateRoute>
            <Cart />
          </PrivateRoute>
        }
      />

      <Route
        path="/orders"
        element={
          <PrivateRoute>
            <Orders />
          </PrivateRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />

      {/* Admin */}
      <Route
        path="/admin"
        element={
          <PrivateRoute>
            <AdminRoute>
              <Dashboard />
            </AdminRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/restaurants"
        element={
          <PrivateRoute>
            <AdminRoute>
              <RestaurantsAdmin />
            </AdminRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/foods"
        element={
          <PrivateRoute>
            <AdminRoute>
              <FoodsAdmin />
            </AdminRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/categories"
        element={
          <PrivateRoute>
            <AdminRoute>
              <CategoriesAdmin />
            </AdminRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/ingredients"
        element={
          <PrivateRoute>
            <AdminRoute>
              <IngredientsAdmin />
            </AdminRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/orders"
        element={
          <PrivateRoute>
            <AdminRoute>
              <OrdersAdmin />
            </AdminRoute>
          </PrivateRoute>
        }
      />

    </Routes>
  );
}
