import React from 'react';
import './card.css';

const Card = ({ title }) => {
  return (
    <div className="card">
      <div className="card-conteiner">
        <h2 className="card-title">{title}</h2>
        <input className="card-input" placeholder="번지수 입력" />

        <button className="card-button">입력완료</button>
      </div>
    </div>
  );
};

export default Card;
