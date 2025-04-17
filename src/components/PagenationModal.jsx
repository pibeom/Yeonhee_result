import React, { useState } from 'react';
import Slider from 'react-slick';
import styled from 'styled-components';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const PaginationModal = ({ isOpen, onClose, cards = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!isOpen) return null;

  const settings = {
    infinite: false,
    slidesToShow: 1.15,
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
        <StyledSlider {...settings}>
          {cards.map((img, idx) => (
            <CardWrapper key={idx}>
              {idx === currentIndex && (
                <CloseButton onClick={onClose}>✕</CloseButton>
              )}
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
`;

const CardWrapper = styled.div`
  position: relative;
`;

const CardImage = styled.img`
  width: 300px;
  transition: all 0.3s ease;
  opacity: 1;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 13px;
  right: 16px;
  border: none;
  font-size: 20px;
  cursor: pointer;
  background: transparent;
  color: transparent;
  z-index: 10;
`;

export default PaginationModal;
