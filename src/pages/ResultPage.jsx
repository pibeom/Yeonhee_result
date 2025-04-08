import React from 'react';
import styled from 'styled-components';
import GaugeGraph from '../components/GaugeGraph.jsx';

const Container = styled.div`
  width: 390px;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  background-color: #f8f9fa; /* 배경색 추후 변경 */
`;

const ResultPage = () => {
  return (
    <Container>
      <p>나는 어떤 사람일까?</p>
      <GaugeGraph value={62} unit="점" />
    </Container>
  );
};

export default ResultPage;
