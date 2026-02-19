import { useEffect, useState } from "react";
import {
  getAdminOrders,
  updateAdminOrderStatus,
} from "../../api/order";

export default function OrdersAdmin() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusUpdates, setStatusUpdates] = useState({});

  const loadOrders = () => {
    setLoading(true);
    getAdminOrders()
      .then((res) => setOrders(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = (orderId, value) => {
    setStatusUpdates((prev) => ({ ...prev, [orderId]: value }));
  };

  const handleUpdateStatus = (orderId) => {
    const status = statusUpdates[orderId];
    if (!status) return;

    updateAdminOrderStatus(orderId, status).then(() => {
      loadOrders();
    });
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Orders (Admin)</h1>

      {loading && (
        <div className="text-sm text-gray-600 flex items-center gap-2">
          <span className="inline-block h-4 w-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin" />
          <span>Loading...</span>
        </div>
      )}

      <div className="space-y-2">
        {orders.map((o) => (
          <div
            key={o.id}
            className="flex items-center justify-between border-b py-2 gap-2"
          >
            <div>
              <div className="font-medium">
                Order #{o.id} — ₹{o.total}
              </div>
              <div className="text-xs text-gray-600">
                Status: {o.status}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                className="border p-1 text-xs"
                placeholder="New status"
                value={statusUpdates[o.id] ?? ""}
                onChange={(e) =>
                  handleStatusChange(o.id, e.target.value)
                }
              />
              <button
                onClick={() => handleUpdateStatus(o.id)}
                className="px-2 py-1 border rounded text-xs"
              >
                Update
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

