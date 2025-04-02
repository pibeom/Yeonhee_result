import React, { useState } from "react";
import "./ProgressBar.css";

const ProgressBar = () => {
  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div className={`step ${step >= 1 ? "active" : ""}`}></div>
        <div className={`step ${step >= 2 ? "active" : ""}`}></div>
        <div className={`step ${step >= 3 ? "active" : ""}`}></div>
      </div>
      <button onClick={nextStep} className="next-button">
        Next
      </button>
    </div>
  );
};

export default ProgressBar;
