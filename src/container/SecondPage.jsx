import { React } from 'react';
import styled from 'styled-components';
import CategoryProgressBar from '../components/CategoryProgressBar.jsx';
import Checkbutton1 from '../assets/images/checkbutton1.png';

const SecondPage = () => {
  //   const [status] = useState('');
  return (
    <Container>
      <CategorySection>
        <MainDesc>
          {
            '사람마다 기질에 따라 강하게 나타나는 유형이\n 있을 뿐, 우리 마음속에는 8가지 유형의 버디가\n 모두 살고 있습니다. '
          }
        </MainDesc>
        <SubDesc>
          {
            '각각의 버디들은 어른이 되어가는 나의 성격에\n 긍정적인 영향을 주는 심리적인 요소로 성장하기도\n 하고, 상처를 받아 삐딱해진 탓에 나를 함정에\n 빠뜨리기도 합니다. '
          }
        </SubDesc>
        <CategoryProgressBar scores={[10, 7, 10, 5, 5, 7, 3, 10]} />
        <Spacer />
        <Footter>
          <CheckImage src={Checkbutton1} alt="체크로고" />
          <FooterDesc>
            {
              '어른이 되어서도 마음에 남아 나를 지켜주는 성장 자원\n들이 있습니다. 성장 자원이 풍부할수록 어른이 되었을\n 때 스트레스, 좌절과 같은 부정적인 상황을 스스로\n 회복하는 역량이 높아지게 됩니다.'
            }
          </FooterDesc>
        </Footter>
      </CategorySection>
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
  background-color: #4b6394; /* 배경색 추후 변경 */
`;

const CategorySection = styled.div`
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
  background: linear-gradient(to bottom, transparent 0%, #ffffff 100%);
`;

export default SecondPage;
