import React from "react";
import Navbar from "../components/Navbar";
//import "./styles/home.css";   // ✅ you can add extra styles if needed

const Home = () => {
  return (
    <div className={`home-page ${document.documentElement.classList.contains("dark") ? "dark" : ""}`}>
      <Navbar />
      <div style={{ padding: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>Welcome to DevPortfolio 🚀</h1>
        <p style={{ marginTop: "16px" }}>Showcase your projects and skills here.</p>
      </div>
    </div>
  );
};

export default Home;
