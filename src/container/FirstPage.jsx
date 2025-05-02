import { React, useRef } from 'react';
import styled from 'styled-components';
import EgoProgressBar from '../components/EgoProgressBar.jsx';
import EgoStrengthCard from '../components/EgoStrengthCard.jsx';
import EgoTrustCard from '../components/EgoTrustCard.jsx';
import EgoRelianceCard from '../components/EgoRelianceCard.jsx';
import CheckIcon from '../components/CheckIcon.jsx';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const createMarkup = (text) => {
  if (typeof text !== 'string') {
    return { __html: '' };
  }

  const processedText = text.replace(/\n/g, '<br />');
  return { __html: processedText };
};

const FirstPage = ({ name, strengthScore, trustScore, relianceScore }) => {
  const EgoStrengthCardRef = useRef(null);
  const EgoTrustCardRef = useRef(null);
  const EgoRelianceCardRef = useRef(null);
  const checkIconRef = useRef(null);

  const inView1 = useInView(EgoStrengthCardRef, { once: true, amount: 0.7 });
  const inView2 = useInView(EgoTrustCardRef, { once: true, amount: 0.7 });
  const inView3 = useInView(EgoRelianceCardRef, { once: true, amount: 0.7 });
  const inView4 = useInView(checkIconRef, { once: true, amount: 1 });

  return (
    <Container>
      <StrengthSection>
        <EgoProgressBar step={1} />
        <MainDesc
          dangerouslySetInnerHTML={createMarkup(
            '나를 위협하는 각종 스트레스와 문제 상황에 얼마나 잘\n 대처할 수 있는지를 의미합니다.',
          )}
        />
        <SubDesc
          dangerouslySetInnerHTML={createMarkup(
            "살면서 겪게 되는 여러 상황의 '결과'로 삶을 평가하지\n 않고, 하나의 '과정'을 겪는 경험으로 받아들이는 내적\n 단단함은 나를 지키는 중요한 요소 중 하나입니다.",
          )}
        />
        <EgoStrengthCard
          inView={inView1}
          ref={EgoStrengthCardRef}
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={inView1 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          name={name}
          score={strengthScore}
        />
        <Spacer />
        <EgoProgressBar step={2} />
        <MainDesc
          dangerouslySetInnerHTML={createMarkup(
            '어떤 일을 성공적으로 해낼 수 있다고 스스로를 믿는\n 정도를 의미합니다.',
          )}
        />
        <SubDesc
          dangerouslySetInnerHTML={createMarkup(
            '문제가 생겼을 때 스스로 생각하고 해결하기 위해서는\n 나 자신을 얼마나 믿고 있는지가 중요합니다. 타고나는\n 것이 아닌, 꾸준한 노력으로 성공 경험을 쌓다 보면\n 키워나갈 수 있는 부분입니다.',
          )}
        />
        <EgoTrustCard
          inView={inView2}
          ref={EgoTrustCardRef}
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={inView2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          name={name}
          score={trustScore}
        />
        <Spacer />
        <EgoProgressBar step={3} />
        <MainDesc
          dangerouslySetInnerHTML={createMarkup(
            '인간관계에서 타인의 반응을 얼마나 민감하게 느끼며\n 의식하는지를 의미합니다.',
          )}
        />
        <SubDesc
          dangerouslySetInnerHTML={createMarkup(
            '사람들과 관계 맺기 위해서는 어느 정도의 공감과 배려\n가 필요 하지만, 나와 타인 사이의 적절한 균형을 잃지\n 않는 것 또한 중요합니다.',
          )}
        />
        <EgoRelianceCard
          inView={inView3}
          ref={EgoRelianceCardRef}
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={inView2 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          name={name}
          score={relianceScore}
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
            circleColor="#94B7DA"
            strokeColor="#efefef"
            circleStroke="none"
          />
          <FooterDesc
            dangerouslySetInnerHTML={createMarkup(
              '조금 더 단단해지고 싶다면, 작은 관점의 변화부터\n 시도해 보세요. 어느새 단단해진 나의 마음을 발견할\n 수 있을 거예요.',
            )}
          />
        </Footter>
      </StrengthSection>
    </Container>
  );
};

export default FirstPage;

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
    #98b7d4 15%,
    #98b7d4 100%
  );
`;

const StrengthSection = styled.div`
  margin-top: 80px;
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
  text-shadow: 0px 0px 1px rgb(0 0 0 / 25%);
  color: #858784;
  margin: 10px 0px 90px 0px;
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
`;
