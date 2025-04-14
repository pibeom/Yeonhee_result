import React from 'react';
import styled from 'styled-components';

const DualScoreBar = ({
  leftValue = 0,
  rightValue = 0,
  leftLabel = '존중',
  rightLabel = '성장',
}) => {
  const clamp = (v) => Math.max(0, Math.min(100, v));
  const left = clamp(leftValue);
  const right = clamp(rightValue);

  return (
    <Wrapper>
      <BarContainer>
        <BarBackground />
        <LeftFill style={{ transform: `scaleX(${left / 100})` }} />
        <RightFill style={{ transform: `scaleX(${right / 100})` }} />
        <CenterLine />

        {/* 왼쪽 인디케이터 */}
        {left > 0 && (
          <LabelWithTriangle style={{ left: `calc(50% - ${left / 2}%)` }}>
            <Triangle />
            <LabelText>{leftLabel}</LabelText>
          </LabelWithTriangle>
        )}

        {/* 오른쪽 인디케이터 */}
        {right > 0 && (
          <LabelWithTriangle style={{ left: `calc(50% + ${right / 2}%)` }}>
            <Triangle />
            <LabelText>{rightLabel}</LabelText>
          </LabelWithTriangle>
        )}
      </BarContainer>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  width: 100%;
  max-width: 360px;
  background-color: #97b6d3;
  padding: 40px 15px;
`;

const BarContainer = styled.div`
  position: relative;
  height: 20px;
  background-color: transparent;
`;

const BarBackground = styled.div`
 position: absolute;
  top: -4%;
  left: -1%;
  width: 100%;
  height: 100%;
  background-image: repeating-linear-gradient(
    to right,
    #9EB0C3,
    #9EB0C3 2px,
    transparent 1px,
    transparent calc(100% / 8)
  );
  background-color: rgba(255, 255, 255, 0.15);
  border: 2px solid #9EB0C3;
`;

const LeftFill = styled.div`
  position: absolute;
  right: 50%;
  width: 50%;
  height: 100%;
  background-color: #e9ebed;
  transform-origin: right center;
  transition: transform 0.4s ease;
  margin: 0px 2px 0px 0px;
`;

const RightFill = styled.div`
  position: absolute;
  left: 50%;
  width: 50%;
  height: 100%;
  background-color: #e9ebed;
  transform-origin: left center;
  transition: transform 0.4s ease;
`;

const CenterLine = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  width: 1px;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.5);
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
