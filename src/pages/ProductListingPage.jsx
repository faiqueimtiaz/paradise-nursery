import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { plants } from "../data";
import { addToCart } from "../store/cartSlice";

function ProductListingPage() {
  const cart = useSelector(state => state.cart.cart);
  const dispatch = useDispatch();

  const handleAdd = (plant) => {
    dispatch(addToCart(plant));
  };

  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div>
      <Header tagline="Your indoor paradise awaits!" />
      {categories.map(cat => (
        <div key={cat}>
          <h2>{cat}</h2>
          <div className="product-grid">
            {plants.filter(p => p.category === cat).map(plant => (
              <ProductCard
                key={plant.id}
                plant={plant}
                handleAdd={handleAdd}
                inCart={cart.some(item => item.id === plant.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductListingPage;
