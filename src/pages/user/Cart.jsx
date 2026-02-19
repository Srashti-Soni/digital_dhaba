import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { createOrder } from "../../api/order";
import Spinner from "../../components/common/Spinner";
import { useToast } from "../../context/ToastContext";

export default function Cart() {
  const { cart, loading, updateItem, removeItem, clearCart } =
    useContext(CartContext);
  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState("");
  const nav = useNavigate();
  const { showToast } = useToast();

  const handleQuantityChange = (item, nextQty) => {
    if (nextQty < 1) {
      removeItem(item.id);
      return;
    }

    updateItem(item.id, nextQty);
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0 || placing) {
      return;
    }

    setPlacing(true);
    setMessage("");

    // Assuming backend creates order from current cart for the user.
    createOrder({})
      .then(() => {
        setMessage("Order placed successfully!");
        showToast("Order placed successfully!", "success");
        clearCart();
        nav("/orders");
      })
      .catch(() => {
        setMessage("Failed to place order. Please try again.");
        showToast("Failed to place order. Please try again.", "error");
      })
      .finally(() => {
        setPlacing(false);
      });
  };

  return (
    <div className="p-4 space-y-4">
      {loading && cart.length === 0 && (
        <div className="text-gray-600 text-sm flex items-center gap-2">
          <Spinner />
          <span>Loading cart...</span>
        </div>
      )}

      {cart.length > 0 && (
        <div className="flex items-center gap-2">
          <button
            onClick={clearCart}
            className="bg-gray-200 px-3 py-1 rounded text-sm"
            disabled={placing}
          >
            Clear cart
          </button>
          <button
            onClick={handlePlaceOrder}
            className="bg-green-500 text-white px-3 py-1 rounded text-sm"
            disabled={placing}
          >
            {placing ? "Placing order..." : "Place Order"}
          </button>
        </div>
      )}

      {cart.length === 0 && !loading && (
        <div className="text-gray-600 text-sm">Your cart is empty.</div>
      )}

      {message && (
        <div className="text-sm text-green-700">{message}</div>
      )}

      {cart?.items?.map(item => (
        <div
          key={item.id}
          className="flex items-center justify-between border-b py-2"
        >
          <div>
            <div className="font-medium">{item.food.name}</div>
            <div className="text-xs text-gray-600">
              ₹{item.food.price} each
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleQuantityChange(item, item.qty - 1)}
              className="px-2 py-1 border rounded text-sm"
            >
              -
            </button>
            <span className="min-w-[2rem] text-center text-sm">
              {item.qty}
            </span>
            <button
              onClick={() => handleQuantityChange(item, item.qty + 1)}
              className="px-2 py-1 border rounded text-sm"
            >
              +
            </button>
            <button
              onClick={() => removeItem(item.id)}
              className="px-2 py-1 border rounded text-xs text-red-600"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
