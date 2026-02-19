import { Link } from "react-router-dom";

export default function RestaurantCard({ res }) {
  return (
    <Link to={`/restaurants/${res.id}`}>
      <div className="border p-4 rounded shadow hover:shadow-md transition-shadow">
        <h2 className="text-lg font-bold">{res.name}</h2>
        <p>{res.address}</p>
      </div>
    </Link>
  );
}
