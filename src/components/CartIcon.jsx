import React from "react";
import { useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const CartIcon = ({ color = "darkgreen" }) => {
  const items = useSelector((state) => state.cart.items);
  const navigate = useNavigate();

  const totalItems = items.reduce((total, item) => total + (item.quantity || 1), 0);

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        cursor: "pointer",
      }}
      onClick={() => navigate("/cart")}
    >
      <FaShoppingCart size={28} color={color} />
      {totalItems > 0 && (
        <span
          style={{
            position: "absolute",
            top: "-8px",
            right: "-10px",
            backgroundColor: "red",
            color: "white",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          {totalItems}
        </span>
      )}
    </div>
  );
};

export default CartIcon;
