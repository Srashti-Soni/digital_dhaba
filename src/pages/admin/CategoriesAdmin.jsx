import { useEffect, useState } from "react";
import { getCategories, createCategory } from "../../api/category";

export default function CategoriesAdmin() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");

  const loadCategories = () => {
    setLoading(true);
    getCategories()
      .then((res) => setCategories(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = (e) => {
    e.preventDefault();
    createCategory({ name }).then(() => {
      setName("");
      loadCategories();
    });
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Categories (Admin)</h1>

      <form onSubmit={handleCreate} className="flex gap-2">
        <input
          className="border p-2"
          placeholder="Category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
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

      <ul className="list-disc pl-5">
        {categories.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </div>
  );
}

