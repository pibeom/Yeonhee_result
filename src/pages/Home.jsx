import React from 'react';
import './home.css';
import logo from '../logo.svg';

const Home = () => {
  return (
    <div className="container">
      <img src={logo} alt="Logo" className="logo" />
    </div>
  );
};

export default Home;
