import { useEffect, useState } from "react";
import {
  getIngredientsByRestaurant,
  createIngredientCategory,
  createIngredient,
} from "../../api/ingredient";

export default function IngredientsAdmin() {
  const [restaurantId, setRestaurantId] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [ingredientName, setIngredientName] = useState("");

  const loadIngredients = (id) => {
    if (!id) {
      setIngredients([]);
      return;
    }
    getIngredientsByRestaurant(id).then((res) => setIngredients(res.data));
  };

  useEffect(() => {
    if (restaurantId) {
      loadIngredients(restaurantId);
    }
  }, [restaurantId]);

  const handleCreateCategory = (e) => {
    e.preventDefault();
    if (!restaurantId || !categoryName) return;
    createIngredientCategory({
      restaurantId,
      name: categoryName,
    }).then(() => {
      setCategoryName("");
      loadIngredients(restaurantId);
    });
  };

  const handleCreateIngredient = (e) => {
    e.preventDefault();
    if (!restaurantId || !ingredientName) return;
    createIngredient({
      restaurantId,
      name: ingredientName,
    }).then(() => {
      setIngredientName("");
      loadIngredients(restaurantId);
    });
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Ingredients (Admin)</h1>

      <div className="flex gap-2">
        <input
          className="border p-2"
          placeholder="Restaurant ID"
          value={restaurantId}
          onChange={(e) => setRestaurantId(e.target.value)}
        />
      </div>

      <form onSubmit={handleCreateCategory} className="flex gap-2 flex-wrap">
        <input
          className="border p-2"
          placeholder="New category name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-3 py-1">
          Add Category
        </button>
      </form>

      <form onSubmit={handleCreateIngredient} className="flex gap-2 flex-wrap">
        <input
          className="border p-2"
          placeholder="New ingredient name"
          value={ingredientName}
          onChange={(e) => setIngredientName(e.target.value)}
        />
        <button className="bg-blue-500 text-white px-3 py-1">
          Add Ingredient
        </button>
      </form>

      <div className="space-y-1">
        {ingredients.map((ing) => (
          <div key={ing.id} className="text-sm border-b py-1">
            {ing.name}
          </div>
        ))}
      </div>
    </div>
  );
}

