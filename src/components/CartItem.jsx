import React from "react";

function CartItem({ item, handleQuantity, handleRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <h3>{item.name}</h3>
      <p>${item.price}</p>
      <div className="quantity-controls">
        <button onClick={() => handleQuantity(item.id, item.quantity - 1)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => handleQuantity(item.id, item.quantity + 1)}>+</button>
      </div>
      <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
      <button onClick={() => handleRemove(item.id)}>Remove</button>
    </div>
  );
}

export default CartItem;
