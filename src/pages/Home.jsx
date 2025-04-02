import React from "react";
import "./Home.css";
import logo from "../logo.svg";

const Home = () => {
  return (
    <div className="container">
      <img src={logo} alt="Logo" className="logo" />
    </div>
  );
};

export default Home;