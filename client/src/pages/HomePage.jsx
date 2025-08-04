import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-banner">
        <div className="banner-content">
          <h1>Welcome to BookAndGo</h1>
          <p>Discover beautiful destinations around the world</p>
          <button onClick={() => navigate("/explore")}>Start Exploring</button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
