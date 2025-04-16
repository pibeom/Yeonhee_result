import { React } from 'react';
import styled from 'styled-components';
import AdultTypeProgressBar from '../components/AdultTypeProgressBar.jsx';
import CheckIcon from '../components/CheckIcon.jsx';
import ButtonWithModal from '../components/ButtonWithModal.jsx';
import RadarGraph from '../components/RaderGraph.jsx';

import card1 from '../assets/images/card-완벽주의자.png';
import card2 from '../assets/images/card-부캐부자.png';
import card3 from '../assets/images/card-카멜레온.png';
import card4 from '../assets/images/card-리액션천재.png';
import card5 from '../assets/images/card-실용주의자.png';
import card6 from '../assets/images/card-은둔시인.png';
import card7 from '../assets/images/card-명품조력자.png';
import card8 from '../assets/images/card-프로헌신러.png';
import ScorePager from '../components/ScorePager.jsx';

const ThirdPage = ({ name }) => {
  const scoreList = [
    { left: 50, right: 75 },
    { left: 40, right: 60 },
    { left: 55, right: 45 },
    { left: 10, right: 80 },
  ];
  return (
    <Container>
      <AdultTypeSection>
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
        <MainDesc> {name} 님의 성인아이 유형 </MainDesc>
        <AdultTypeProgressBar scores={[10, 7, 10, 5, 5, 7, 3, 10]} />
        <Spacer />
        <ClickText>click!</ClickText>
        <ButtonWithModal
          buttonText="다른 성인아이 유형이 궁금하다면!"
          cards={[card1, card2, card3, card4, card5, card6, card7, card8]}
        />
        <Spacer />
        <Title> 신념 </Title>
        <SubDesc>
          {`신념은 어떤 것을 굳게 믿는 마음을 뜻하며, 
            삶의 목표와 방향을 일러주는 나침반과 같은 
            역할을 합니다. 

            그것은 우리를 올바른 방향으로 이끌어주지만, 때로는 
            새로운 길을 찾기 위해 그 방향을 조절할 줄도 
            알아야 합니다.`.trim()}
        </SubDesc>
        <Spacer />
        <ScorePager scores={scoreList} />
        <Spacer />
        <Footter>
          <CheckIcon circleColor="#f8f9fa" strokeColor="#97B6D3" />
          <FooterDesc>
            {`너무 한가지 신념만을 고수하다 보면 때론 나의 
              중심을 크게 벗어나 헤메이게 될 수도 있습니다.

              개개인의 신념 그래프 모양은 조금씩 다를 수 
              있습니다. 하지만 한 쪽으로 지나치게 치우지지 
              않는 것을 추천합니다.`.trim()}
          </FooterDesc>
        </Footter>
      </AdultTypeSection>
    </Container>
  );
};

const Container = styled.div`
  width: 390px;
  min-height: 100vh;
  border-radius: 20px 20px 0px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #98b7d4;
`;

const AdultTypeSection = styled.div`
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
  font-weight: 700;
  letter-spacing: 0%;
  line-height: 28px;
  color: #efefef;
  margin: 0px 0px 15px 0px;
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
  margin: 20px 0px 90px 0px;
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
  margin: 20px 0px 90px 0px;
  white-space: pre-line;
  text-align: center;
`;

const Title = styled.h2`
  font-family: Freesentation;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #efefef;
  margin: 10px 0px 40px 0px;
  white-space: pre-line;
  text-align: center;
`;

const Spacer = styled.div`
  height: 300px; /* 원하는 만큼 조절 가능 */
`;

const ClickText = styled.span`
  // font-family: Freesentation;
  margin: 13px 0px;
  color: #efefef;
  font-size: 18px;
  font-weight: 100;
`;

const Footter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 390px;
  height: 450px;
  background: linear-gradient(to bottom, transparent 0%, #f8f8f8 100%);
`;

export default ThirdPage;
