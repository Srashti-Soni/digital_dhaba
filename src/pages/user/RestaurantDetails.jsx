import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FoodCard from "../../components/cards/FoodCard";
import { getRestaurantById } from "../../api/restaurant";
import { getFoodsByRestaurant } from "../../api/food";

export default function RestaurantDetails() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    if (!id) return;

    getRestaurantById(id)
      .then((res) => setRestaurant(res.data))
      .catch((err) => {
        console.error("Failed to load restaurant", err);
      });

    getFoodsByRestaurant(id)
      .then((res) => setFoods(res.data))
      .catch((err) => {
        console.error("Failed to load foods for restaurant", err);
      });
  }, [id]);

  return (
    <div className="p-4 space-y-4">
      {restaurant && (
        <div className="border p-4 rounded shadow">
          <h1 className="text-2xl font-bold">{restaurant.name}</h1>
          {restaurant.address && <p className="text-gray-600">{restaurant.address}</p>}
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
}

