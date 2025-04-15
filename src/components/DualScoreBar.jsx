import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const DualScoreBar = ({
  leftValue = 0,
  rightValue = 0,
  leftLabel = '존중',
  rightLabel = '성장',
}) => {
  const clamp = (v) => Math.max(0, Math.min(100, v));
  const left = clamp(leftValue);
  const right = clamp(rightValue);

  const [isAnimating, setIsAnimating] = useState(true);
  const [leftProgress, setLeftProgress] = useState(0);
  const [rightProgress, setRightProgress] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const start = performance.now();

    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);

      setLeftProgress(Math.round(left * progress));
      setRightProgress(Math.round(right * progress));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
      }
    };

    requestAnimationFrame(animate);
  }, [left, right]);

  // 너비를 절반 기준으로 계산
  const leftWidth = leftProgress / 2;
  const rightWidth = rightProgress / 2;

  return (
    <Wrapper>
      <BarContainer>
        <BarBackground />
        <CenterLine />

        {/* 왼쪽 Fill */}
        <Fill
          as={motion.div}
          initial={{ width: 0 }}
          animate={{ width: `${leftWidth}%` }}
          transition={{ duration: 0.4 }}
          style={{
            right: '50%',
            transformOrigin: 'right',
          }}
        />

        {/* 오른쪽 Fill */}
        <Fill
          as={motion.div}
          initial={{ width: 0 }}
          animate={{ width: `${rightWidth}%` }}
          transition={{ duration: 0.4 }}
          style={{
            left: '50%',
            transformOrigin: 'left',
          }}
        />

        {/* 왼쪽 라벨 */}
        <LabelWithTriangle
          style={{
            left: `calc(50% - ${leftWidth}%)`,
          }}
        >
          <Triangle />
          <LabelText>{isAnimating ? leftLabel : `${leftProgress}%`}</LabelText>
        </LabelWithTriangle>

        {/* 오른쪽 라벨 */}
        <LabelWithTriangle
          style={{
            left: `calc(50% + ${rightWidth}%)`,
          }}
        >
          <Triangle />
          <LabelText>
            {isAnimating ? rightLabel : `${rightProgress}%`}
          </LabelText>
        </LabelWithTriangle>
      </BarContainer>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 100%;
  max-width: 320px;
  background-color: #97b6d3;
  padding: 40px 15px;
`;

const BarContainer = styled.div`
  position: relative;
  height: 20px;
  width: 100%;
`;

const BarBackground = styled.div`
  position: absolute;
  top: -4%;
  left: -1%;
  width: 100%;
  height: 100%;
  background-image: repeating-linear-gradient(
    to right,
    #9eb0c3,
    #9eb0c3 2px,
    transparent 1px,
    transparent calc(100% / 8)
  );
  background-color: rgba(255, 255, 255, 0.15);
  border: 2px solid #9eb0c3;
`;

const Fill = styled(motion.div)`
  position: absolute;
  height: 100%;
  background-color: #e9ebed;
`;

const CenterLine = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  width: 1px;
  height: 100%;
  background-color: rgba(107, 107, 107, 0.8);
  z-index: 2;
`;

const LabelWithTriangle = styled.div`
  position: absolute;
  top: -35px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  pointer-events: none;
`;

const LabelText = styled.span`
  color: #efefef;
  font-size: 14px;
  font-weight: 600;
  font-family: 'Freesentation';
`;

const Triangle = styled.div`
  margin-top: 4px;
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 9px solid #efefef;
`;

export default DualScoreBar;
