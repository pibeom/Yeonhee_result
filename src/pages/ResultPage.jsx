import React from 'react';
import styled from 'styled-components';
import PipeGraph from '../components/PipeGraph.jsx';
import RadarGraph from '../components/RaderGraph.jsx';
import DualScoreBar from '../components/DualScoreBar.jsx';
import FirstPage from '../container/FirstPage.jsx';
import SecondPage from '../container/SecondPage.jsx';

const ResultPage = () => {
  return (
    <Container>
      <FirstPageTitle> 나는 어떤 사람일까? </FirstPageTitle>
      <FirstPage />
      <SecondPageTitle> 꿈꾸던 다락방 </SecondPageTitle>
      <SecondPage />
      <ThirdPageTitle> 나의 일상 </ThirdPageTitle>
      <PipeGraph
        data={[
          { id: 'A', label: 'A', value: 20 },
          { id: 'B', label: 'B', value: 20 },
          { id: 'C', label: 'C', value: 35 },
          { id: 'D', label: 'D', value: 25 },
        ]}
      />
      <RadarGraph
        data={[
          { 항목: '완벽주의자', 나: 100 },
          { 항목: '부캐부자', 나: 100 },
          { 항목: '카멜레온', 나: 15 },
          { 항목: '리액션천재', 나: 30 },
          { 항목: '실용주의자', 나: 40 },
          { 항목: '은둔시인', 나: 70 },
          { 항목: '명품조력자', 나: 70 },
          { 항목: '프로헌신러', 나: 70 },
        ]}
      />
      <DualScoreBar
        leftLabel={'존중'}
        rightLabel={'성장'}
        leftValue={55}
        rightValue={80}
      />
    </Container>
  );
};

const Container = styled.div`
  width: 390px;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  background-color: #f8f9fa; /* 배경색 추후 변경 */
`;

const FirstPageTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #97b6d3;
  margin: 760px 0px 15px 0px;
`;

const SecondPageTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #4b6394;
  margin: 760px 0px 15px 0px;
`;

const ThirdPageTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #97b6d3;
  margin: 760px 0px 15px 0px;
`;
export default ResultPage;
