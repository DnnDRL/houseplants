import React from "react";
import { Link, useLocation } from "react-router-dom";
import CartIcon from "./CartIcon";

function Header() {
  const location = useLocation();
  const isLandingPage = location.pathname === "/";

  return (
    <header
      style={{
        color: "white",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "60px",
        position: "relative",
      }}
    >
      {!isLandingPage && (
        <Link
          to="/"
          style={{
            position: "absolute",
            left: "20px",
            color: "white",
            textDecoration: "none",
            fontSize: "16px",
            border: "1px solid white",
            padding: "6px 12px",
            borderRadius: "4px",
            backgroundColor: "transparent",
          }}
        >
          ← Back
        </Link>
      )}

      <h2
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "32px",
          margin: 0,
        }}
      >
        Paradise Nursery
      </h2>

      <div style={{ position: "absolute", right: "20px" }}>
        <CartIcon color="white" />
      </div>
    </header>
  );
}

export default Header;
