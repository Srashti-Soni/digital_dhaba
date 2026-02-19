import { useEffect, useState } from "react";
import RestaurantCard from "../../components/cards/RestaurantCard";
import { getRestaurants } from "../../api/restaurant";

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    getRestaurants().then((res) => setRestaurants(res.data));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {restaurants.map((res) => (
        <RestaurantCard key={res.id} res={res} />
      ))}
    </div>
  );
}
