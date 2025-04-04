import React from 'react';
import './ProgressBar.css';

const ProgressBar = ({ step }) => {
  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div className={`step ${step >= 1 ? 'active' : ''}`}></div>
        <div className={`step ${step >= 2 ? 'active' : ''}`}></div>
        <div className={`step ${step >= 3 ? 'active' : ''}`}></div>
      </div>
    </div>
  );
};

export default ProgressBar;
