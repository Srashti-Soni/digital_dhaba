import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="p-4 space-y-2">
      <h1 className="text-xl font-bold">Admin Dashboard</h1>
      <div className="flex flex-col space-y-1 text-sm">
        <Link to="/admin/restaurants">Manage Restaurants</Link>
        <Link to="/admin/foods">Manage Foods</Link>
        <Link to="/admin/categories">Manage Categories</Link>
        <Link to="/admin/ingredients">Manage Ingredients</Link>
        <Link to="/admin/orders">Manage Orders</Link>
      </div>
    </div>
  );
}
