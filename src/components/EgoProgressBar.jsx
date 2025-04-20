import React from 'react';
import styled from 'styled-components';

const stepLabels = ['자아 강도', '자아 신뢰도', '외부 신뢰도'];

const EgoProgressBar = ({ step }) => {
  return (
    <Container>
      <Bar>
        {stepLabels.map((label, index) => {
          const isActive = step === index + 1;
          return (
            <StepWrapper key={index}>
              <Square active={isActive} />
              <Label active={isActive}>{label}</Label>
            </StepWrapper>
          );
        })}
      </Bar>
    </Container>
  );
};

const Container = styled.div`
  background-color: #97b6d3;
  padding: 30px 0;
  display: flex;
  justify-content: center;
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 300px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 6px;
    width: 250px;
    left: 18px;
    right: 0;
    height: 3px;
    background-color: #8faac5;
    z-index: 0;
  }
`;

const StepWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1;
`;

const Square = styled.div`
  width: 14px;
  height: 14px;
  background-color: ${({ active }) => (active ? '#efefef' : '#8FAAC5')};
  transition: background-color 0.3s ease;
`;

const Label = styled.span`
  margin-top: 20px;
  font-size: 16px;
  font-weight: ${({ active }) => (active ? 'bold' : 'normal')};
  color: ${({ active }) => (active ? '#efefef' : '#8FAAC5')};
  transition: color 0.3s ease;
  font-family: Freesentation;
`;

export default EgoProgressBar;
