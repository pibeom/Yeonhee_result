import React, { useState } from 'react';
import styled from 'styled-components';
import Slider from 'react-slick';
import image from '../assets/images/home.png';
import OutroPagenation from '../components/OutroPagenation';
import Modal from '../components/Modal.jsx';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const OutroPage = ({ name }) => {
  const [step, setStep] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    afterChange: (index) => setStep(index + 1),
  };

  return (
    <Container>
      <OutroSection>
        <SliderWrapper>
          <Slider {...settings}>
            <Slide>
              <OutroPagenation name={name} step={1} />
            </Slide>
            <Slide>
              <OutroPagenation name={name} step={2} onOpenModal={openModal} />
            </Slide>
            <Slide>
              <OutroPagenation name={name} step={3} onOpenModal={openModal} />
            </Slide>
          </Slider>
        </SliderWrapper>
        <Spacer />
        <Footer>
          <HomeImage src={image} alt="집이미지" />
          <FooterDesc>
            {`내면의 방을 열고 나와 마주한 시간어떠셨나요?
            어쩌면,모든 해답은 항상 내 안에 있었을지도
            모릅니다.당신의 내일에 행운을 빌며 - 
            또 만나요!`}
          </FooterDesc>
        </Footer>
      </OutroSection>

      {isModalOpen && <Modal step={step} onClose={closeModal} />}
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
`;

const OutroSection = styled.div`
  margin-top: 80px;
  width: 390px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const SliderWrapper = styled.div`
  width: 100%;
  // height: 500px;
`;

const Slide = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Spacer = styled.div`
  display: flex;
  height: 400px;
  background: linear-gradient(to top, transparent 0%, #98b7d4 100%);
`;

const Footer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  // background: linear-gradient(to bottom, transparent 0%, #f8f9fa 100%);
`;

const FooterDesc = styled.p`
  font-family: Freesentation;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0%;
  line-height: 28px;
  color: #858784;
  margin: 10px 0px 50px 0px;
  white-space: pre-line;
  text-align: center;
`;

const HomeImage = styled.img`
  max-width: 100%;
  max-height: 100%;
`;
