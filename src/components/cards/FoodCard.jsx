import { useState } from "react";
import FoodDetailsModal from "../modals/FoodDetailsModal";

export default function FoodCard({ food }) {

  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="bg-white rounded-2xl shadow hover:shadow-lg cursor-pointer transition overflow-hidden"
      >
        <img
          src={food.imageUrl}
          alt={food.name}
          className="w-full h-40 object-cover"
        />

        <div className="p-3 space-y-1">

          <h3 className="font-semibold text-lg">
            {food.name}
          </h3>

          <p className="text-sm text-gray-500">
            {food.description?.slice(0, 50)}...
          </p>

          <div className="flex justify-between items-center pt-2">

            <span className="font-bold text-orange-500">
              ₹{food.price}
            </span>

            <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded">
              {food.calories || 250} cal
            </span>

          </div>
        </div>
      </div>

      <FoodDetailsModal
        food={food}
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
