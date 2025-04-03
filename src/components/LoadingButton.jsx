import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoadingButton.css';

const LoadingButton = ({ duration = 5000, nextPage = '/next' }) => {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setLoading(false);
          return 100;
        }
        return prev + 1;
      });
    }, duration / 100); // duration에 맞춰 100%까지 진행

    return () => clearInterval(interval);
  }, [duration]);

  const handleClick = () => {
    if (!loading) navigate(nextPage);
  };

  return (
    <div
      className={`loading-button ${loading ? 'loading' : 'ready'}`}
      onClick={handleClick}
    >
      <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      <span className="button-text">
        {loading ? '결과 확인하기 !' : '결과 확인하기 !'}
      </span>
    </div>
  );
};

export default LoadingButton;
