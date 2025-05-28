import React from 'react';
import styled from 'styled-components';

const ProgressBar = ({ step }) => {
  return (
    <ProgressContainer>
      <Bar>
        <Step active={step >= 1} />
        <Step active={step >= 2} />
        {/* <Step active={step >= 3} /> */}
      </Bar>
    </ProgressContainer>
  );
};

const ProgressContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  background-color: #f8f9fa;
  padding-top: 80px;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
`;

const Bar = styled.div`
  display: flex;
  background-color: #e1e1e1;
  // width: 173px;
  width: 92px;
  height: 2px;
  justify-content: space-between;
  margin-bottom: 20px;
  align-items: center;
  box-shadow: 0px 1px 1px rgba(0, 0, 0, 0.336);
`;

const Step = styled.div`
  width: 12px;
  height: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ active }) => (active ? '#858784' : '#e1e1e1')};
  color: ${({ active }) => (active ? 'white' : 'inherit')};
  font-size: 18px;
  font-weight: bold;
  box-shadow: 0px 1px 1px rgba(0, 0, 0, 0.336);
  transition:
    background 0.3s,
    color 0.3s;
`;

export default ProgressBar;
