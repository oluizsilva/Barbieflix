import React from "react";
import "./Header.css";
import logo from "../../assets/logo/barbieflix_logo.png";

export default function Header() {
  return (
    <header className="header">
      <img src= {logo} alt="BarbieFlix Logo" className="logo">
      </img>

      <div className="search-container">
        <input
        type= "text"
        placeholder="Buscar filmes..."
        className="search-input"
        ></input>

      </div>
    </header>
  );
}
