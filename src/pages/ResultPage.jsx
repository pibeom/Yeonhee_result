import React from 'react';
import styled from 'styled-components';
import { useLocation } from 'react-router-dom';
import FirstPage from '../container/FirstPage.jsx';
import SecondPage from '../container/SecondPage.jsx';
import ThirdPage from '../container/ThirdPage.jsx';
import OutroPage from '../container/OutroPage.jsx';
import paper from '../assets/images/paper.png';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const ResultPage = () => {
  const { state } = useLocation();
  const name = state?.name || '사용자';

  const firstTitleRef = useRef(null);
  const secondTitleRef = useRef(null);
  const thirdTitleRef = useRef(null);

  const inView1 = useInView(firstTitleRef, { once: true, amount: 1 });
  const inView2 = useInView(secondTitleRef, { once: true, amount: 1 });
  const inView3 = useInView(thirdTitleRef, { once: true, amount: 1 });

  return (
    <Container
      as={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      <FirstPageTitle
        ref={firstTitleRef}
        as={motion.h2}
        initial={{ opacity: 0, y: 20 }}
        animate={inView1 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {' '}
        나는 어떤 사람일까?{' '}
      </FirstPageTitle>
      <FirstPage name={name} />
      <SecondPageTitle
        ref={secondTitleRef}
        as={motion.h2}
        initial={{ opacity: 0, y: 20 }}
        animate={inView2 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {' '}
        꿈꾸던 다락방{' '}
      </SecondPageTitle>
      <SecondPage name={name} />
      <ThirdPageTitle
        ref={thirdTitleRef}
        as={motion.h2}
        initial={{ opacity: 0, y: 20 }}
        animate={inView3 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {' '}
        나의 일상{' '}
      </ThirdPageTitle>
      <ThirdPage name={name} />
      <OutroPage name={name} />
    </Container>
  );
};

export default ResultPage;

const Container = styled.div`
  overflow-x: hidden;
  width: 390px;
  min-width: 100vh;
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

const SecondPageTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #4b6394;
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
