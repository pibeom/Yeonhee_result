import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, animate } from 'framer-motion';

const DualScoreBar = ({
  leftValue = 0,
  rightValue = 0,
  leftLabel = '존중',
  rightLabel = '성장',
}) => {
  const [progress, setProgress] = useState(0); // 0 ~ 1
  const [leftProgress, setLeftProgress] = useState(0);
  const [rightProgress, setRightProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  const left = Math.max(0, Math.min(100, leftValue));
  const right = Math.max(0, Math.min(100, rightValue));
  const leftWidth = (left / 2) * progress;
  const rightWidth = (right / 2) * progress;

  const getJoinText = (left, right) => {
    const lastChar = left.charAt(left.length - 1);
    const isFinal = (lastChar.charCodeAt(0) - 44032) % 28 !== 0;
    const connector = isFinal ? '과' : '와';
    return `${left}${connector} ${right}`;
  };

  useEffect(() => {
    const delay = 1000;

    const timeout = setTimeout(() => {
      const controls = animate(0, 1, {
        duration: 1,
        onUpdate: (v) => {
          setProgress(v);
          setLeftProgress(Math.round(left * v));
          setRightProgress(Math.round(right * v));
        },
        onComplete: () => {
          setIsAnimating(false);
        },
      });

      // 정리
      return () => controls.stop();
    }, delay);

    // 타이머 정리
    return () => clearTimeout(timeout);
  }, [left, right]);

  return (
    <Wrapper>
      <BarContainer>
        <BarBackground />
        <CenterLine />

        {/* 왼쪽 막대 */}
        <Fill
          as={motion.div}
          animate={{ width: `${leftWidth}%` }}
          transition={{ duration: 0 }}
          style={{
            right: '50%',
            transformOrigin: 'right',
          }}
        />

        {/* 오른쪽 막대 */}
        <Fill
          as={motion.div}
          animate={{ width: `${rightWidth}%` }}
          transition={{ duration: 0 }}
          style={{
            left: '50%',
            transformOrigin: 'left',
          }}
        />

        {/* 중앙 텍스트 */}
        {progress === 0 && (
          <LabelWithTriangle style={{ left: '50%' }}>
            <Triangle />
            <LabelText>{getJoinText(leftLabel, rightLabel)}</LabelText>
          </LabelWithTriangle>
        )}

        {/* 왼쪽 라벨 */}
        {left > 0 && progress > 0 && (
          <LabelWithTriangle style={{ left: `calc(50% - ${leftWidth}%)` }}>
            <Triangle />
            <LabelText>
              {isAnimating ? leftLabel : `${leftProgress}%`}
            </LabelText>
          </LabelWithTriangle>
        )}

        {/* 오른쪽 라벨 */}
        {right > 0 && progress > 0 && (
          <LabelWithTriangle style={{ left: `calc(50% + ${rightWidth}%)` }}>
            <Triangle />
            <LabelText>
              {isAnimating ? rightLabel : `${rightProgress}%`}
            </LabelText>
          </LabelWithTriangle>
        )}
      </BarContainer>
    </Wrapper>
  );
};

export default DualScoreBar;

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
  top: -5%;
  left: 0%;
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
  height: 90%;
  background-color: #e9ebed;
`;

const CenterLine = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  width: 2px;
  height: 100%;
  background-color: #9eb0c3;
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
  font-weight: 500;
  font-family: 'Freesentation';
  text-shadow: 0px 0px 1px rgb(0 0 0 / 25%);
`;

const Triangle = styled.div`
  margin-top: 4px;
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 9px solid #efefef;
`;
