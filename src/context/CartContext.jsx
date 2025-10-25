import React, { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (plant) => {
    if (!cart.find(item => item.id === plant.id)) {
      setCart([...cart, { ...plant, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, newQty) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity: newQty } : item
    ).filter(item => item.quantity > 0));
  };

  const removeItem = (id) => setCart(cart.filter(item => item.id !== id));

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeItem, totalItems, totalCost }}>
      {children}
    </CartContext.Provider>
  );
}
