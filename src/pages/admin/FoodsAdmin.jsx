import { useEffect, useState } from "react";
import { getFoods, createFood, deleteFood } from "../../api/food";

export default function FoodsAdmin() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    price: "",
    restaurantId: "",
  });

  const loadFoods = () => {
    setLoading(true);
    getFoods()
      .then((res) => setFoods(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadFoods();
  }, []);

  const handleCreate = (e) => {
    e.preventDefault();
    createFood({
      name: form.name,
      price: Number(form.price),
      restaurantId: form.restaurantId,
    }).then(() => {
      setForm({ name: "", price: "", restaurantId: "" });
      loadFoods();
    });
  };

  const handleDelete = (id) => {
    deleteFood(id).then(() => {
      loadFoods();
    });
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Foods (Admin)</h1>

      <form onSubmit={handleCreate} className="flex gap-2 flex-wrap">
        <input
          className="border p-2"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          className="border p-2"
          placeholder="Restaurant ID"
          value={form.restaurantId}
          onChange={(e) =>
            setForm({ ...form, restaurantId: e.target.value })
          }
        />
        <button className="bg-blue-500 text-white px-3 py-1">
          Add
        </button>
      </form>

      {loading && (
        <div className="text-sm text-gray-600 flex items-center gap-2">
          <span className="inline-block h-4 w-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />
          <span>Loading...</span>
        </div>
      )}

      <div className="space-y-2">
        {foods.map((f) => (
          <div
            key={f.id}
            className="flex items-center justify-between border-b py-2"
          >
            <div>
              <div className="font-medium">{f.name}</div>
              <div className="text-xs text-gray-600">
                ₹{f.price} · Restaurant #{f.restaurantId}
              </div>
            </div>
            <button
              onClick={() => handleDelete(f.id)}
              className="px-2 py-1 border rounded text-xs text-red-600"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

