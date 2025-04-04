import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoadingButton.css';

const LoadingButton = ({ duration = 5000, nextPage = '/resultpage' }) => {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 1;
        if (newProgress >= 100) {
          clearInterval(interval);
          setLoading(false);
          return 100;
        }
        return newProgress;
      });
    }, duration / 100); // duration에 맞춰 100%까지 진행

    return () => clearInterval(interval);
  }, [duration]);

  const handleClick = () => {
    if (!loading) {
      navigate(nextPage);
    }
  };

  return (
    <div
      className={`loading-button ${loading ? 'loading' : 'ready'}`}
      onClick={handleClick}
      style={{ cursor: loading ? 'not-allowed' : 'pointer' }}
    >
      <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      <span className="button-text">
        {loading ? '결과 확인 중...' : '결과 확인하기'}
      </span>
    </div>
  );
};

export default LoadingButton;
