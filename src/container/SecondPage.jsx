import React, { useRef } from 'react';
import styled from 'styled-components';
import CategoryProgressBar from '../components/CategoryProgressBar.jsx';
import CheckIcon from '../components/CheckIcon.jsx';
import ButtonWithModal from '../components/ButtonWithModal.jsx';
import PipeGraph from '../components/PipeGraph.jsx';
import backgroundImage from '../assets/images/background.png';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

import card1 from '../assets/images/card-세상만끽.svg';
import card2 from '../assets/images/card-천방지축.svg';
import card3 from '../assets/images/card-사랑듬뿍.svg';
import card4 from '../assets/images/card-탐험대장.svg';
import card5 from '../assets/images/card-감정만땅.svg';
import card6 from '../assets/images/card-안전제일.svg';
import card7 from '../assets/images/card-지구평화.svg';
import card8 from '../assets/images/card-어른아이.svg';

const SecondPage = ({ name, budyScore, pipeGraphScore, starScore }) => {
  const checkIconRef1 = useRef(null);
  const ButtonRef = useRef(null);
  const PipeGraphRef = useRef(null);
  const checkIconRef2 = useRef(null);

  const inView1 = useInView(checkIconRef1, { once: true, amount: 1 });
  const inView2 = useInView(ButtonRef, { once: true, amount: 1 });
  const inView3 = useInView(PipeGraphRef, { once: true, amount: 0.3 });
  const inView4 = useInView(checkIconRef2, { once: true, amount: 1 });

  return (
    <Container>
      <CategorySection>
        <MainDesc>
          {`사람마다 기질에 따라 강하게 나타나는 유형이 
            있을 뿐, 우리 마음속에는 8가지 유형의 버디가
            모두 살고 있습니다.`.trim()}
        </MainDesc>
        <SubDesc>
          {`각각의 버디들은 어른이 되어가는 나의 성격에
            긍정적인 영향을 주는 심리적인 요소로 성장하기도
            하고, 상처를 받아 삐딱해진 탓에 나를 함정에
            빠뜨리기도 합니다.`.trim()}
        </SubDesc>
        <CategoryProgressBar scores={budyScore} />
        <Spacer />
        <CheckIcon
          inView={inView1}
          ref={checkIconRef1}
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={inView1 ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          circleColor="#efefef"
          strokeColor="#3E5A8A"
          circleStroke="none"
        />
        <SubDesc>
          {`나답게 살고 싶은 마음이 들 때면, 내 마음속 버디를 
            떠올려보세요. 순수했던 어린 시절의 당신을 따라가다
            보면 그 답을 찾는 데 도움이 될 거예요.`.trim()}
        </SubDesc>
        <Spacer />

        <motion.div
          ref={ButtonRef}
          initial={{ opacity: 0 }}
          animate={inView2 ? { opacity: [0, 1, 0, 1] } : {}}
          transition={{
            duration: 3, // 전체 길이 늘림
            times: [0, 0.3, 0.6, 1], // 각 keyframe 타이밍
            ease: 'easeInOut',
          }}
        >
          <ButtonWithModal
            buttonText="다른 버디 유형이 궁금하다면!"
            cards={[card1, card2, card3, card4, card5, card6, card7, card8]}
          />
        </motion.div>

        <ClickText>click!</ClickText>
        <Spacer />
        <Spacer />
        <PipeGraph
          inView={inView3}
          ref={PipeGraphRef}
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={inView3 ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          data={[
            {
              id: 'A',
              label: 'A',
              value: pipeGraphScore?.[0] ?? 0,
              color: '#EBF992',
            },
            {
              id: 'B',
              label: 'B',
              value: pipeGraphScore?.[1] ?? 0,
              color: '#9EEF9E',
            },
            {
              id: 'C',
              label: 'C',
              value: pipeGraphScore?.[2] ?? 0,
              color: '#E3B7E3',
            },
            {
              id: 'D',
              label: 'D',
              value: pipeGraphScore?.[3] ?? 0,
              color: '#7DCDDE',
            },
          ]}
          name={name}
          starScore={starScore}
        />
        <Spacer />
        <Spacer />
        <Spacer />
        <Footter>
          <CheckIcon
            inView={inView4}
            ref={checkIconRef2}
            as={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={inView4 ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
            circleColor="#4B6394"
            strokeColor="#efefef"
            circleStroke="none"
          />
          <FooterDesc>
            {`어른이 되어서도 마음에 남아 나를 지켜주는 성장 자원
              들이 있습니다. 성장 자원이 풍부할수록 어른이 되었을
              때 스트레스, 좌절과 같은 부정적인 상황을 스스로
              회복하는 역량이 높아지게 됩니다.`.trim()}
          </FooterDesc>
        </Footter>
      </CategorySection>
    </Container>
  );
};

export default SecondPage;

const Container = styled.div`
  width: 100%;
  max-width: 390px;
  min-width: 320px;
  overflow-x: hidden;
  border-radius: 20px 20px 0px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-image: url(${backgroundImage}); /* ✅ 변수 사용 */
  background-size: cover;
  background-position: center;
`;

const CategorySection = styled.div`
  margin-top: 40px;
  width: 100%;
  max-width: 390px;
  min-width: 320px;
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
  color: #4b6394;
  margin: 20px 0px 90px 0px;
  text-shadow: 0px 0px 1px rgb(0 0 0 / 25%);
  white-space: pre-line;
  text-align: center;
`;

const Spacer = styled.div`
  height: 300px;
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
  background: linear-gradient(to bottom, transparent 0%, #f8f9fa 100%);
`;

const ClickText = styled.span`
  font-family: Freesentation;
  margin: 13px 0px;
  color: #a5b0c6;
  font-size: 18px;
  font-weight: 100;
`;
