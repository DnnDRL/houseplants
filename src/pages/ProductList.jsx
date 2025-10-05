import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../slices/cartSlice";
import { plants } from "../data/plants";
import "../styles.css";

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div className="product-list">
      <div className="plant-grid">
        {plants.map((plant) => {
          const isAdded = cartItems.some((item) => item.id === plant.id);

          return (
            <div key={plant.id} className="plant-card">
              <img
                src={plant.image}
                alt={plant.name}
                className="plant-image"
              />
              <h3>{plant.name}</h3>
              <p>Category: {plant.category}</p>
              <p>Php{plant.price.toFixed(2)}</p>

              <button
                onClick={() =>
                  dispatch(
                    addToCart({
                      id: plant.id,
                      name: plant.name,
                      price: plant.price,
                      image: plant.image,
                    })
                  )
                }
                disabled={isAdded}
                className={`add-button ${isAdded ? "disabled" : ""}`}
              >
                {isAdded ? "Added to Cart" : "Add to Cart"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProductList;
