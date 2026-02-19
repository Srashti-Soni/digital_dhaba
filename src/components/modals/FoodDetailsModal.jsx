import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function FoodDetailsModal({ food, isOpen, onClose }) {
  const [portion, setPortion] = useState("medium");
  const [qty, setQty] = useState(1);
  const [showMore, setShowMore] = useState(false);

  if (!isOpen || !food) return null;

  const portionFactor = {
    small: 0.8,
    medium: 1,
    large: 1.3,
  };

  const calories = Math.round(
    food.calories * portionFactor[portion] * qty
  );

  const price = (
    food.price * portionFactor[portion] * qty
  ).toFixed(2);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white rounded-2xl max-w-md w-full shadow-xl overflow-hidden"
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
        >
          {/* Image */}
          <div className="relative">
            <img
              src={food.imageUrl}
              alt={food.name}
              className="w-full h-56 object-cover"
            />

            <button
              onClick={onClose}
              className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 shadow"
            >
              ✕
            </button>
          </div>

          {/* Content */}
          <div className="p-5 space-y-4">

            {/* Title */}
            <div>
              <h2 className="text-2xl font-bold">{food.name}</h2>
              <p className="text-gray-500 text-sm">
                {food.category || "Delicious Food"}
              </p>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-600 text-sm">
                {showMore
                  ? food.description
                  : food.description?.slice(0, 90) + "..."}
              </p>

              <button
                onClick={() => setShowMore(!showMore)}
                className="text-orange-500 text-sm font-medium mt-1"
              >
                {showMore ? "Show less" : "Read more"}
              </button>
            </div>

            {/* Nutrition */}
            <div className="bg-orange-50 rounded-xl p-3 grid grid-cols-3 text-center text-sm">
              <div>
                <p className="font-semibold">{calories}</p>
                <p className="text-gray-500">Calories</p>
              </div>
              <div>
                <p className="font-semibold">
                  {food.protein || "12g"}
                </p>
                <p className="text-gray-500">Protein</p>
              </div>
              <div>
                <p className="font-semibold">
                  {food.carbs || "28g"}
                </p>
                <p className="text-gray-500">Carbs</p>
              </div>
            </div>

            {/* Portion */}
            <div>
              <p className="font-medium mb-1">Portion Size</p>

              <div className="flex gap-2">
                {["small", "medium", "large"].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPortion(p)}
                    className={`flex-1 py-2 rounded-lg border ${
                      portion === p
                        ? "bg-orange-500 text-white border-orange-500"
                        : "border-gray-300"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3 border rounded-lg px-3 py-1">

                <button
                  onClick={() => qty > 1 && setQty(qty - 1)}
                  className="text-xl"
                >
                  −
                </button>

                <span className="font-medium">{qty}</span>

                <button
                  onClick={() => setQty(qty + 1)}
                  className="text-xl"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="text-sm text-gray-500">Total Price</p>
                <p className="text-xl font-bold text-orange-500">
                  ₹{price}
                </p>
              </div>

            </div>

            {/* Add Button */}
            <button
              className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
            >
              Add To Cart
            </button>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
