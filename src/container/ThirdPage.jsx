import React, { useRef } from 'react';
import styled from 'styled-components';
import AdultTypeProgressBar from '../components/AdultTypeProgressBar.jsx';
import CheckIcon from '../components/CheckIcon.jsx';
import ButtonWithModal from '../components/ButtonWithModal.jsx';
import RadarGraph from '../components/RaderGraph.jsx';
import clickfinger from '../assets/images/clickfinger.png';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

import card1 from '../assets/images/card-완벽주의자.svg';
import card2 from '../assets/images/card-부캐부자.svg';
import card3 from '../assets/images/card-카멜레온.svg';
import card4 from '../assets/images/card-리액션천재.svg';
import card5 from '../assets/images/card-실용주의자.svg';
import card6 from '../assets/images/card-은둔시인.svg';
import card7 from '../assets/images/card-명품조력자.svg';
import card8 from '../assets/images/card-프로헌신러.svg';
import ScorePager from '../components/ScorePager.jsx';

const ThirdPage = ({ name, raderGrapeScore, dualScore }) => {
  const RadarGraphRef = useRef(null);
  const ClickfingerRef = useRef(null);
  const ScorePagerRef = useRef(null);
  const checkIconRef = useRef(null);

  const inView1 = useInView(RadarGraphRef, { once: true, amount: 0.7 });
  const inView2 = useInView(ClickfingerRef, { once: true, amount: 1 });
  const inView3 = useInView(ScorePagerRef, { once: true, amount: 1 });
  const inView4 = useInView(checkIconRef, { once: true, amount: 1 });

  const scoreList = [
    {
      left: dualScore?.[0] ?? 0,
      right: dualScore?.[1] ?? 0,
      leftLabel: '존중',
      rightLabel: '성장',
    },
    {
      left: dualScore?.[2] ?? 0,
      right: dualScore?.[3] ?? 0,
      leftLabel: '유연성',
      rightLabel: '절대성',
    },
    {
      left: dualScore?.[4] ?? 0,
      right: dualScore?.[5] ?? 0,
      leftLabel: '인내',
      rightLabel: '의사표현',
    },
    {
      left: dualScore?.[6] ?? 0,
      right: dualScore?.[7] ?? 0,
      leftLabel: '독립성',
      rightLabel: '관계성',
    },
  ];
  return (
    <Container>
      <AdultTypeSection>
        <RadarGraph
          inView={inView1}
          ref={RadarGraphRef}
          as={motion.div}
          initial={{ opacity: 0, y: 0 }}
          animate={inView2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          data={[
            { 항목: '완벽주의자', 나: raderGrapeScore?.[0] ?? 0 },
            { 항목: '부캐부자', 나: raderGrapeScore?.[1] ?? 0 },
            { 항목: '카멜레온', 나: raderGrapeScore?.[2] ?? 0 },
            { 항목: '리액션천재', 나: raderGrapeScore?.[3] ?? 0 },
            { 항목: '실용주의자', 나: raderGrapeScore?.[4] ?? 0 },
            { 항목: '은둔시인', 나: raderGrapeScore?.[5] ?? 0 },
            { 항목: '명품조력자', 나: raderGrapeScore?.[6] ?? 0 },
            { 항목: '프로헌신러', 나: raderGrapeScore?.[7] ?? 0 },
          ]}
        />
        <MainDesc> {name} 님의 성인아이 유형 </MainDesc>
        <AdultTypeProgressBar scores={raderGrapeScore} />
        <Spacer />
        <ButtonWithModal
          buttonText="다른 성인아이 유형이 궁금하다면!"
          cards={[card1, card2, card3, card4, card5, card6, card7, card8]}
        />
        <motion.div
          ref={ClickfingerRef}
          initial={{ opacity: 0 }}
          animate={inView2 ? { opacity: [0, 1, 0, 1] } : {}}
          transition={{
            duration: 3, // 전체 길이 늘림
            times: [0, 0.3, 0.6, 1], // 각 keyframe 타이밍
            ease: 'easeInOut',
          }}
        >
          <Clickfinger src={clickfinger} alt="집이미지" />
        </motion.div>
        <Spacer />
        <Title> 신념 </Title>
        <SubDesc>
          {`어른이 된 우리는 살아가며 크고 작은 선택을 하게 
            됩니다. 이 과정을 반복하다 보면 나를 지탱하는 
            신념이 생겨납니다.

            신념은 ‘어떤 것을 굳게 믿는 마음’을 뜻하며, 
            삶의 목표와 방향을 일러주는 나침반과 같은 
            역할을 합니다.`.trim()}
        </SubDesc>
        <Spacer />
        <ScorePager
          inView={inView3}
          ref={ScorePagerRef}
          as={motion.div}
          initial={{ opacity: 0, y: 0 }}
          animate={inView3 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          scores={scoreList}
        />
        <Spacer />
        <Footter>
          <CheckIcon
            inView={inView4}
            ref={checkIconRef}
            as={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={inView4 ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            circleColor="none"
            strokeColor="#97B6D3"
            circleStroke="#97B6D3"
            circleRadius="12"
          />
          <FooterDesc>
            {`한 가지의 신념만을 고수하려다 보면 중심을 잃고 
              헤매게 될지도 모릅니다.

              개개인의 신념 그래프 모양은 조금씩 다를 수 있지만, 
              한 쪽으로 지나치게 치우치지 않는 것이 좋습니다.`.trim()}
          </FooterDesc>
        </Footter>
      </AdultTypeSection>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  max-width: 390px;
  min-width: 320px;
  border-radius: 20px 20px 0px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(
    to top,
    transparent 0%,
    #98b7d4 20%,
    #98b7d4 100%
  );
`;

const AdultTypeSection = styled.div`
  width: 100%;
  max-width: 390px;
  min-width: 320px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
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
  display: flex;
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
  text-shadow: 0px 0px 1px rgb(0 0 0 / 25%);
  line-height: 28px;
  color: #858784;
  margin: 20px 0px 90px 0px;
  white-space: pre-line;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #efefef;
  margin: 10px 0px 40px 0px;
  white-space: pre-line;
  text-align: center;
  text-shadow: 0px 1px 2px rgb(0 0 0 1);
`;

const Spacer = styled.div`
  height: 300px; /* 원하는 만큼 조절 가능 */
`;

const Footter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 390px;
  min-width: 320px;
  height: 450px;
`;

const Clickfinger = styled.img`
  position: absolute; /* 💡 절대 위치 */
  top: 1655px; /* 버튼 아래로 얼마나 겹칠지 조정 */
  left: 50%;
  transform: translateX(-50%);
  width: 42.04px; /* 크기 조절 가능 */
  z-index: 0; /* 버튼보다 위로 오게 */
`;

export default ThirdPage;
