import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const LoadingButton = ({ duration = 5000, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const start = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const percent = Math.min((elapsed / duration) * 100, 100);
      setProgress(percent);

      if (percent >= 100) {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 300);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [duration]);

  const handleClick = () => {
    if (!loading && onComplete) {
      onComplete();
    }
  };

  return (
    <ButtonWrapper loading={loading} onClick={handleClick}>
      <ProgressBar style={{ width: `${progress}%` }} loading={loading} />
      <ButtonText>{loading ? '결과 확인하기' : '결과 확인하기!'}</ButtonText>
    </ButtonWrapper>
  );
};

export default LoadingButton;

const ButtonWrapper = styled.div`
  position: relative;
  width: 330px;
  height: 50px;
  background: ${({ loading }) => (loading ? '#efefef' : '#6EB0F1')};
  border-radius: 10px;
  box-shadow: 0px 0px 2px 0px rgb(0 0 0 / 25%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  color: ${({ loading }) => (loading ? '#adadad' : 'white')};
  cursor: ${({ loading }) => (loading ? 'not-allowed' : 'pointer')};
  transition: background 0.3s ease-in-out;
  pointer-events: ${({ loading }) => (loading ? 'none' : 'auto')};

  &:hover {
    background: ${({ loading }) => (!loading ? '#6EB0F1' : '')};
  }
`;

const ProgressBar = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  height: ${({ loading }) => (loading ? '100%' : '0')};
  background: #c2d7ec;
  transition: width 0.2s linear;
  z-index: 1;
  opacity: ${({ loading }) => (loading ? 0.8 : 0)};
  display: ${({ loading }) => (loading ? 'block' : 'none')};
  border-radius: 10px;
`;

const ButtonText = styled.span`
  font-family: 'Freesentation';
  font-size: 20px;
  font-weight: 500;
  position: relative;
  text-shadow: 0px 0px 1px rgb(0 0 0 / 25%);
  z-index: 2;
`;
