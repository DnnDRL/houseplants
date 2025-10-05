import React from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  const containerStyle = {
    position: "relative",
    height: "100vh",
    overflow: "hidden",
    color: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
  };

  const backgroundStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundImage:    'url("https://www.greenproventures.com/wp-content/uploads/2022/09/The-Most-Important-Benefits-of-a-Greenhouse-GreenPro-Ventures.jpg")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    filter: "blur(5px) brightness(0.9)",
    zIndex: -1,
  };

  const contentStyle = {
    padding: "20px",
    maxWidth: "600px",
    zIndex: 1,
  };

  const headingStyle = {
    fontSize: "75px",
    marginBottom: "20px",
  };

  const paragraphStyle = {
    fontSize: "25px",
    marginBottom: "30px",
  };

  const buttonStyle = {
    backgroundColor: "white",
    color: "green",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      <div style={backgroundStyle}></div>

      <div style={contentStyle}>
        <h1 style={headingStyle}>Paradise Nursery</h1>
        <p style={paragraphStyle}>
          At Paradise Nursery, we provide a wide variety of indoor and outdoor plants to beautify your space.
          Whether you're a beginner or a plant expert, we have something for everyone!
        </p>
        <button
          style={buttonStyle}
          onClick={() => navigate("/products")}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#d6ffd6")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "white")}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
