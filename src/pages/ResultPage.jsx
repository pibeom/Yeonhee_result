import React from 'react';
import styled from 'styled-components';
import DualScoreBar from '../components/DualScoreBar.jsx';
import FirstPage from '../container/FirstPage.jsx';
import SecondPage from '../container/SecondPage.jsx';
import ThirdPage from '../container/ThirdPage.jsx';

const ResultPage = () => {
  return (
    <Container>
      <FirstPageTitle> 나는 어떤 사람일까? </FirstPageTitle>
      <FirstPage />
      <SecondPageTitle> 꿈꾸던 다락방 </SecondPageTitle>
      <SecondPage />
      <ThirdPageTitle> 나의 일상 </ThirdPageTitle>
      <ThirdPage />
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
