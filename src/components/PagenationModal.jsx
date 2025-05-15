import React, { useState } from 'react';
import Slider from 'react-slick';
import styled from 'styled-components';
import closeButtonImg from '../assets/images/closebutton.png';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const PaginationModal = ({ isOpen, onClose, cards = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isOpen) return null;

  const settings = {
    infinite: false,
    slidesToShow: 1.15,
    dots: true,
    centerMode: true,
    centerPadding: '0px',
    arrows: false,
    swipeToSlide: true,
    speed: 400,
    focusOnSelect: true,
    initialSlide: 0,
    afterChange: (index) => setCurrentIndex(index),
  };

  return (
    <ModalBackdrop>
      <SliderWrap>
        <CloseButton onClick={onClose}>
          <CloseButtonImg src={closeButtonImg} alt="클로즈이미지" />
        </CloseButton>
        <StyledSlider {...settings}>
          {cards.map((img, idx) => (
            <CardWrapper key={idx}>
              <CardImage
                src={img}
                alt={`card-${idx}`}
                isActive={idx === currentIndex}
              />
            </CardWrapper>
          ))}
        </StyledSlider>
      </SliderWrap>
    </ModalBackdrop>
  );
};

export default PaginationModal;

const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 999;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const SliderWrap = styled.div`
  width: 350px;
  height: 500px;
  display: flex;
  align-items: center;
`;

const StyledSlider = styled(Slider)`
  width: 100%;
  overflow: visible;

  .slick-slide {
    display: flex !important;
    justify-content: center;
    align-items: center;
    height: auto;
  }

  .slick-track {
    display: flex !important;
    align-items: center;
  }

  .slick-dots {
    bottom: -46px;
  }
`;

const CardWrapper = styled.div`
  position: relative;
  backface-visibility: hidden;
  -webkit-transform: translateZ(0);
`;

const CardImage = styled.img`
  width: 300xp;
  // max-width: 300px;
  height: 480px;
  image-rendering: auto;
  backface-visibility: hidden;
  -webkit-transform: translateZ(0);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 40px;
  right: 30px;
  border: none;
  cursor: pointer;
  background: transparent;
  z-index: 10;
`;

const CloseButtonImg = styled.img`
  width: 26px;
`;
