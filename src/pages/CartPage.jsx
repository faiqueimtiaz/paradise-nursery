import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Header from "../components/Header";
import CartItem from "../components/CartItem";
import { updateQuantity, removeItem } from "../store/cartSlice";

function CartPage() {
  const cart = useSelector(state => state.cart.cart);
  const dispatch = useDispatch();

  const handleQuantity = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <Header tagline="Your indoor paradise awaits!" />
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? <p>Your cart is empty</p> :
        <div>
          {cart.map(item => (
            <CartItem key={item.id} item={item} handleQuantity={handleQuantity} handleRemove={handleRemove} />
          ))}
          <h3>Total Items: {totalItems}</h3>
          <h3>Total Cost: ${totalCost.toFixed(2)}</h3>
          <button className="checkout-btn">Checkout</button>
        </div>
      }
    </div>
  );
}

export default CartPage;
