import { createContext, useContext, useEffect, useState } from "react";
import { getCart, addCartItem, updateCartItem, removeCartItem, clearCart as clearCartAPI } from "../api/cart";
import { AuthContext } from "./AuthContext";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);

  // Fetch cart when user is authenticated
  useEffect(() => {
    if (user) {
      setLoading(true);
      getCart()
        .then((res) => {
          setCart(res.data);
        })
        .catch(() => {
          setCart([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [user]);

  const addItem = async ({ foodId, quantity }) => {
  await addCartItem({ foodId, quantity });
  const res = await getCart();
  setCart(res.data);
};


const updateItem = async (cartItemId, quantity) => {
  await updateCartItem({ cartItemId, quantity });
  const res = await getCart();
  setCart(res.data);
};

const removeItem = async (cartItemId) => {
  const res = await removeCartItem(cartItemId);
  setCart(res.data);
};


  const clearCart = () => {
    return clearCartAPI()
      .then(() => {
        setCart([]);
      });
  };

  return (
    <CartContext.Provider value={{ cart, setCart, loading, addItem, updateItem, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}
