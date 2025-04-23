import React from 'react';
import styled from 'styled-components';
import { useLocation } from 'react-router-dom';
import FirstPage from '../container/FirstPage.jsx';
import SecondPage from '../container/SecondPage.jsx';
import ThirdPage from '../container/ThirdPage.jsx';
import OutroPage from '../container/OutroPage.jsx';
import paper from '../assets/images/paper.png';
import { motion } from 'framer-motion';

const ResultPage = () => {
  const { state } = useLocation();
  const name = state?.name || '사용자';
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      <Container>
        <FirstPageTitle> 나는 어떤 사람일까? </FirstPageTitle>
        <FirstPage name={name} />
        <SecondPage name={name} />
        <ThirdPageTitle> 나의 일상 </ThirdPageTitle>
        <ThirdPage name={name} />
        <OutroPage name={name} />
      </Container>
    </motion.div>
  );
};

export default ResultPage;

const Container = styled.div`
  overflow-x: hidden;
  width: 390px;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  align-content: center;
  background-image: url(${paper});
`;

const FirstPageTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #97b6d3;
  margin: 840px 0px 15px 0px;
`;

const ThirdPageTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #97b6d3;
  margin: 760px 0px 15px 0px;
`;
