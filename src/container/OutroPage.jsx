import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import Slider from 'react-slick';
import image from '../assets/images/home.png';
import OutroPagenation from '../components/OutroPagenation';
import Modal from '../components/Modal.jsx';
import { motion, useInView } from 'framer-motion';
import ArrowIcon from '../components/ArrowIcon.jsx';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const OutroPage = ({ name, urPhoto, myPhoto, hiIPhoto }) => {
  const [step, setStep] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.7 });

  const NextArrow = ({ onClick, isDisabled }) => (
    <ArrowRight
      onClick={!isDisabled ? onClick : undefined}
      disabled={isDisabled}
    >
      <ArrowIcon direction="right" disabled={isDisabled} reverse />
    </ArrowRight>
  );

  const PrevArrow = ({ onClick, isDisabled }) => (
    <ArrowLeft
      onClick={!isDisabled ? onClick : undefined}
      disabled={isDisabled}
    >
      <ArrowIcon direction="left" disabled={isDisabled} />
    </ArrowLeft>
  );
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    afterChange: (index) => {
      setStep(index + 1);
      setCurrentSlide(index);
    },
    nextArrow: (
      <NextArrow
        isDisabled={currentSlide === 3} // 마지막 슬라이드 인덱스 (총 4개면 인덱스는 0~3)
      />
    ),
    prevArrow: <PrevArrow isDisabled={currentSlide === 0} />,
  };

  console.log('urPhoto in OutroPage:', urPhoto);
  console.log('myPhoto in OutroPage:', myPhoto);
  console.log('hiIPhoto in OutroPage:', hiIPhoto);
  return (
    <Container>
      <OutroSection>
        <SliderWrapper>
          <Slider {...settings}>
            <Slide>
              <OutroPagenation name={name} />
            </Slide>
            <Slide>
              <OutroPagenation name={name} step={1} onOpenModal={openModal} />
            </Slide>
            <Slide>
              <OutroPagenation name={name} step={2} onOpenModal={openModal} />
            </Slide>
            <Slide>
              <OutroPagenation
                name={name}
                step={3}
                onOpenModal={openModal}
                urPhoto={urPhoto}
                myphoto={myPhoto}
                hiIPhoto={hiIPhoto}
              />
            </Slide>
          </Slider>
        </SliderWrapper>
        <Footer>
          <MotionFooter
            ref={footerRef}
            initial={{ opacity: 0, y: 0 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 5 }}
          >
            <HomeImage src={image} alt="집이미지" />
            <FooterDesc>
              {`내면의 방을 열고 나와 마주한 시간어떠셨나요?
            어쩌면,모든 해답은 항상 내 안에 있었을지도
            모릅니다. 당신의 내일에 행운을 빌며 - 
            또 만나요!`}
            </FooterDesc>
          </MotionFooter>
        </Footer>
      </OutroSection>

      {isModalOpen && (
        <Modal
          step={step}
          onClose={closeModal}
          urPhoto={urPhoto}
          myPhoto={myPhoto}
          hiIPhoto={hiIPhoto}
        />
      )}
    </Container>
  );
};

export default OutroPage;

const Container = styled.div`
  width: 100%;
  max-width: 390px;
  min-width: 320px;
  border-radius: 20px 20px 0px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const OutroSection = styled.div`
  display: flex;
  margin-top: 80px;
  width: 100%;
  max-width: 390px;
  flex-direction: column;
  align-items: center;
`;

const SliderWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
`;

const Slide = styled.div`
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
`;

const MotionFooter = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: end;
  width: 100%;
`;

const Footer = styled.div`
  display: flex;
  height: 800px;
  flex-direction: column;
  align-items: center;
  justify-content: end;
  width: 100%;
  background: linear-gradient(
    to bottom,
    #98b7d4 0%,
    #f7f9fb 50%,
    transparent 100%
  );
`;

const FooterDesc = styled.p`
  font-family: Freesentation;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0%;
  line-height: 28px;
  color: #5b5b5b;
  margin: 10px 0px 50px 0px;
  white-space: pre-line;
  text-align: center;

  // animation: fadein 5s ;

  // @keyframes fadein {
  //   from {
  //     opacity: 0;
  //   }
  //   to {
  //     opacity: 1;
  // }
`;

const HomeImage = styled.img`
  max-width: 100%;
  max-height: 100%;

  // animation: fadein 5s ;

  // @keyframes fadein {
  //   from {
  //     opacity: 0;
  //   }
  //   to {
  //     opacity: 1;
  // }
`;

const ArrowLeft = styled.div`
  position: absolute;
  left: 120px;
  top: 88%;
  z-index: 10;
  transform: translateY(-50%);
  cursor: pointer;
`;

const ArrowRight = styled.div`
  position: absolute;
  right: 120px;
  top: 88%;
  z-index: 10;
  transform: translateY(-50%);
  cursor: pointer;
`;
