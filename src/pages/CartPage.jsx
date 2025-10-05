import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} from "../slices/cartSlice";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <div
      style={{
        backgroundColor: "white",
        color: "darkgreen",
        padding: "20px",
        minHeight: "100vh",
        textAlign: "center",
      }}
    >
      <h1>Your Cart</h1>

      {items.length === 0 ? (
        <>
          <p>Your shopping cart is currently empty.</p>
          <button
            style={buttonStyle}
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </>
      ) : (
        <>
          <p>Total Plants: {totalItems}</p>
          <p>Total Cost: Php{totalCost.toFixed(2)}</p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map((item) => (
              <li
                key={item.id}
                style={listItemStyle}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "60px",
                    height: "60px",
                    objectFit: "cover",
                    borderRadius: "5px",
                    marginRight: "10px",
                  }}
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/60?text=No+Image";
                  }}
                />
                <div style={{ flex: 1, textAlign: "left" }}>
                  <p><strong>{item.name}</strong></p>
                  <p>Unit Price: Php{item.price.toFixed(2)}</p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Subtotal: Php{(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  <button onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
                  <button onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
                  <button
                    style={deleteButtonStyle}
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "20px" }}>
            <button
              style={{ ...buttonStyle, marginRight: "10px" }}
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </button>
            <button
              style={buttonStyle}
              onClick={() => alert("Checkout Coming Soon!")}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const buttonStyle = {
  backgroundColor: "darkgreen",
  color: "white",
  padding: "10px 20px",
  border: "none",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer",
};

const deleteButtonStyle = {
  backgroundColor: "red",
  color: "white",
  border: "none",
  padding: "6px",
  borderRadius: "4px",
  cursor: "pointer",
};

const listItemStyle = {
  marginBottom: "15px",
  padding: "10px",
  border: "1px solid darkgreen",
  borderRadius: "5px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  maxWidth: "500px",
  margin: "10px auto",
};

export default CartPage;
