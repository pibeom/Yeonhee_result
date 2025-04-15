import React from 'react';
import styled from 'styled-components';
import EgoProgressBar from '../components/EgoProgressBar.jsx';
import EgoStrengthCard from '../components/EgoStrengthCard.jsx';
import EgoTrustCard from '../components/EgoTrustCard.jsx';
import EgoRelianceCard from '../components/EgoRelianceCard.jsx';
import Checkbutton1 from '../assets/images/checkbutton1.png';

// 텍스트에서 \n을 <br />로 변환하는 함수
const createMarkup = (text) => {
  if (typeof text !== 'string') {
    console.error('Expected a string, but received:', text);
    return { __html: '' };
  }

  const processedText = text.replace(/\n/g, '<br />');
  console.log('Text after processing:', processedText);
  return { __html: processedText };
};

const FirstPage = ({ name }) => {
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
        <EgoStrengthCard name={name} score={6} />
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
        <EgoTrustCard name={name} score={18} />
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
        <EgoRelianceCard name={name} score={10} />
        <Footter>
          <CheckImage src={Checkbutton1} alt="체크로고" />
          <FooterDesc
            dangerouslySetInnerHTML={createMarkup(
              '조금 더 단단해지고 싶다면, 작은 관점의 변화부터 시\n도해 보세요. 어느새 단단해진 나의 마음을 발견할 수\n 있을 거예요.',
            )}
          />
        </Footter>
      </StrengthSection>
    </Container>
  );
};

export default FirstPage;

const Container = styled.div`
  width: 390px;
  min-height: 100vh;
  border-radius: 20px 20px 0px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #97b6d3; /* 배경색 추후 변경 */
`;

const StrengthSection = styled.div`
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
  color: #858784;
  margin: 10px 0px 90px 0px;
  white-space: pre-line;
  text-align: center;
`;

const CheckImage = styled.img`
  margin-top: 280px;
  width: 26px;
  height: 26px;
  display: flex;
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
