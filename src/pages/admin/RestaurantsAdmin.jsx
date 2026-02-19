import { useEffect, useState } from "react";
import {
  getRestaurants,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from "../../api/restaurant";

export default function RestaurantsAdmin() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", address: "" });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", address: "" });

  const loadRestaurants = () => {
    setLoading(true);
    getRestaurants()
      .then((res) => setRestaurants(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadRestaurants();
  }, []);

  const handleCreate = (e) => {
    e.preventDefault();
    createRestaurant(form).then(() => {
      setForm({ name: "", address: "" });
      loadRestaurants();
    });
  };

  const startEdit = (r) => {
    setEditingId(r.id);
    setEditForm({ name: r.name || "", address: r.address || "" });
  };

  const handleUpdate = (id) => {
    updateRestaurant(id, editForm).then(() => {
      setEditingId(null);
      loadRestaurants();
    });
  };

  const handleDelete = (id) => {
    deleteRestaurant(id).then(() => {
      loadRestaurants();
    });
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Restaurants (Admin)</h1>

      <form onSubmit={handleCreate} className="flex gap-2 flex-wrap">
        <input
          className="border p-2"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="border p-2"
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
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
        {restaurants.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between border-b py-2 gap-2"
          >
            {editingId === r.id ? (
              <>
                <div className="flex flex-col gap-1 flex-1">
                  <input
                    className="border p-1 text-sm"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                  />
                  <input
                    className="border p-1 text-sm"
                    value={editForm.address}
                    onChange={(e) =>
                      setEditForm({ ...editForm, address: e.target.value })
                    }
                  />
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleUpdate(r.id)}
                    className="px-2 py-1 border rounded text-xs"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="px-2 py-1 border rounded text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div className="font-medium">{r.name}</div>
                  <div className="text-xs text-gray-600">
                    {r.address}
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => startEdit(r)}
                    className="px-2 py-1 border rounded text-xs"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(r.id)}
                    className="px-2 py-1 border rounded text-xs text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

