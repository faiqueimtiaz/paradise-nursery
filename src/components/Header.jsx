import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Header({ tagline }) {
  const totalItems = useSelector(state =>
    state.cart.cart.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="header">
      <Link to="/"><h2>Paradise Nursery</h2></Link>
      <p>{tagline}</p>
      <Link to="/cart">🛒 {totalItems}</Link>
    </header>
  );
}

export default Header;
