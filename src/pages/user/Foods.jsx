import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import FoodCard from "../../components/cards/FoodCard";
import { getFoodsByRestaurant } from "../../api/food";

export default function Foods() {
  const { id } = useParams();
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    getFoodsByRestaurant(id).then((res) => setFoods(res.data));
  }, [id]);

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} />
      ))}
    </div>
  );
}
