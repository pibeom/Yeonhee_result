import React from 'react';
import './Card.css';

const Card = ({ title, onAction, onCancel }) => {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <div className="card-buttons">
        <button className="card-button" onClick={onAction}>
          확인
        </button>
        <button className="card-button cancel" onClick={onCancel}>
          취소
        </button>
      </div>
    </div>
  );
};

export default Card;
