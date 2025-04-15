import React from 'react';
import styled from 'styled-components';
import ProgressBar from '../components/ProgressBar';
import image from '../assets/images/home.png';

const OutroPage = ({ name }) => {
  return (
    <Container>
      <OutroSection>
        <ProgressBar step={1} />
        <MainDesc>{name} 님이 답변한 기록을 모두 확인 헀어요!</MainDesc>
        <SubDesc />
        <Spacer />
        <ProgressBar step={2} />
        <MainDesc />
        <SubDesc />
        <Spacer />
        <ProgressBar step={3} />
        <MainDesc />
        <Footter>
          <HomeImage src={image} alt="집이미지" />
          <FooterDesc />
        </Footter>
      </OutroSection>
    </Container>
  );
};

export default OutroPage;

const Container = styled.div`
  width: 390px;
  min-height: 100vh;
  border-radius: 20px 20px 0px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
  //   background-color: #97b6d3;
`;

const OutroSection = styled.div`
  margin-top: 80px;
  width: 390px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const MainDesc = styled.p`
  font-family: Freesentation;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: 0%;
  line-height: 28px;
  color: #adadad;
  margin: 0px 0px 35px 0px;
  white-space: pre-line;
  text-align: center;
`;

const SubDesc = styled.p`
  font-family: Freesentation;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0%;
  line-height: 28px;
  color: #efefef;
  margin: 0px 0px 90px 0px;
  white-space: pre-line;
  text-align: center;
`;

const FooterDesc = styled.p`
  font-family: Freesentation;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0%;
  line-height: 28px;
  color: #858784;
  margin: 10px 0px 90px 0px;
  white-space: pre-line;
  text-align: center;
`;

const HomeImage = styled.img`
  max-width: 80%;
  max-height: 50%;
  cursor: pointer;
`;

const Spacer = styled.div`
  height: 300px; /* 원하는 만큼 조절 가능 */
`;

const Footter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 390px;
  height: 450px;
  background: linear-gradient(to bottom, transparent 0%, #f8f9fa 100%);
`;
