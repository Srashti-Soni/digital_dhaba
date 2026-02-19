import { useEffect, useState } from "react";
import FoodCard from "../../components/cards/FoodCard";
import SearchBar from "../../components/SearchBar";
import { getFoods, searchFoods } from "../../api/food";
import Spinner from "../../components/common/Spinner";

function Home() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadAllFoods = () => {
    setLoading(true);
    getFoods()
      .then((res) => setFoods(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  };

// useEffect(() => {

//   if (!selectedRestaurantId) return;

//   loadAllFoods(selectedRestaurantId);

// }, [selectedRestaurantId]);

// useEffect(() => {
//   loadAllFoods(1); // test id
// }, []);

  const handleSearch = (query) => {
    if (!query) {
      loadAllFoods();
      return;
    }
   console.log("USER:", user);

    setLoading(true);
    searchFoods(query)
      .then((res) => setFoods(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  };

  return (
    <div className="p-4">
      <SearchBar
        onSearch={handleSearch}
        placeholder="Search foods..."
        loading={loading}
      />
           
      {loading && (
        <div className="mb-2 text-gray-600 text-sm flex items-center gap-2">
          <Spinner />
          <span>Loading foods...</span>
        </div>
      )}

      {!loading && foods.length === 0 && (
        <div className="mb-2 text-gray-600 text-sm">
          No foods found. Try a different search.
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        {foods.map((f) => (
          <FoodCard key={f.id} food={f} />
        ))}
      </div>
    </div>
  );
}

export default Home;
