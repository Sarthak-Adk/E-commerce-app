"use client";

import { useCart } from "@/context/cartContext";
const CartModal = () => {
  const { cart, removeFromCart } = useCart();

  return (
    <div className="fixed right-5 top-5 w-80 bg-white p-4 shadow-lg">
      <h2 className="font-bold mb-3">Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="flex justify-between mb-2">
          <span>{item.name} x {item.quantity}</span>
          <button onClick={() => removeFromCart(item.id)}>✕</button>
        </div>
      ))}
    </div>
  );
};

export default CartModal;