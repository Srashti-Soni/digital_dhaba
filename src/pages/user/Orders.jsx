import { useEffect, useState } from "react";
import { getUserOrders } from "../../api/order";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getUserOrders().then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="p-4">
      {orders?.map((o) => (
        <div key={o.id}>Order #{o.id} — ₹{o.total}</div>
      ))}
    </div>
  );
}
