import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const LoadingButton = ({ duration = 5000, nextPage = '/resultpage' }) => {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const start = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const percent = Math.min((elapsed / duration) * 100, 100);
      setProgress(percent);

      if (percent >= 100) {
        clearInterval(interval);
        setTimeout(() => setLoading(false), 300); // 조금 여유를 줘서 transition 끝나고 상태 변경
      }
    }, 20); // 부드럽게 보이도록 빠른 주기로 계산

    return () => clearInterval(interval);
  }, [duration]);

  const handleClick = () => {
    if (!loading) {
      navigate(nextPage);
    }
  };

  return (
    <ButtonWrapper loading={loading} onClick={handleClick}>
      <ProgressBar style={{ width: `${progress}%` }} loading={loading} />
      <ButtonText>{loading ? '결과 확인 중...' : '결과 확인하기'}</ButtonText>
    </ButtonWrapper>
  );
};

const ButtonWrapper = styled.div`
  position: relative;
  width: 330px;
  height: 50px;
  background: ${({ loading }) => (loading ? '#efefef' : '#c2d7ec')};
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  color: ${({ loading }) => (loading ? '#adadad' : 'white')};
  cursor: ${({ loading }) => (loading ? 'not-allowed' : 'pointer')};
  transition: background 0.3s ease-in-out;
  pointer-events: ${({ loading }) => (loading ? 'none' : 'auto')};

  &:hover {
    background: ${({ loading }) => (!loading ? '#55a7ff' : '')};
  }
`;

const ProgressBar = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  height: ${({ loading }) => (loading ? '100%' : '0')};
  background: linear-gradient(90deg, #c2d7ec, #8abdf3);
  transition: width 0.2s linear;
  z-index: 1;
  opacity: ${({ loading }) => (loading ? 0.8 : 0)};
  display: ${({ loading }) => (loading ? 'block' : 'none')};
`;

const ButtonText = styled.span`
  font-family: 'Freesentation';
  font-size: 20px;
  font-weight: 600;
  position: relative;
  z-index: 2;
`;

export default LoadingButton;
