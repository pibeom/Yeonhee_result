import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import Slider from 'react-slick';

import photoframe from '../assets/images/photoframe.png';
import yourphoto from '../assets/images/yourphoto.png';
import backicon from '../assets/images/backicon.svg';

import dailyframe01 from '../assets/images/dailyframe01.png';
import dailyframe02 from '../assets/images/dailyframe02.png';
import dailyframe03 from '../assets/images/dailyframe03.png';
import dailyframe04 from '../assets/images/dailyframe04.png';
import dailyframe05 from '../assets/images/dailyframe05.png';
import dailyframe06 from '../assets/images/dailyframe06.png';
import dailyframe07 from '../assets/images/dailyframe07.png';
import dailyframe08 from '../assets/images/dailyframe08.png';
import dailyframe09 from '../assets/images/dailyframe09.png';

import userphoto01 from '../assets/images/userphoto01.png';
import userphoto02 from '../assets/images/userphoto02.png';
import userphoto03 from '../assets/images/userphoto03.png';
import userphoto04 from '../assets/images/userphoto04.png';
import userphoto05 from '../assets/images/userphoto05.png';
import userphoto06 from '../assets/images/userphoto06.png';
import userphoto07 from '../assets/images/userphoto07.png';
import userphoto08 from '../assets/images/userphoto08.png';
import userphoto09 from '../assets/images/userphoto09.png';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Modal = ({ step, onClose }) => {
  const canvasRef = useRef(null);
  const [mergedImage, setMergedImage] = useState(null);
  const [mergedImages, setMergedImages] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);

  const photoFrames = [
    dailyframe01,
    dailyframe02,
    dailyframe03,
    dailyframe04,
    dailyframe05,
    dailyframe06,
    dailyframe07,
    dailyframe08,
    dailyframe09,
  ];

  const userPhotos = [
    userphoto01,
    userphoto02,
    userphoto03,
    userphoto04,
    userphoto05,
    userphoto06,
    userphoto07,
    userphoto08,
    userphoto09,
  ];

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    return () => {
      document.body.style.overflow = 'auto';
      document.body.style.touchAction = 'auto';
    };
  }, []);

  const loadImage = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.src = src;
    });

  const mergeImagesReturn = async (photoSrc, frameSrc) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    const photoImg = await loadImage(photoSrc);
    const frameImg = await loadImage(frameSrc);

    canvas.width = frameImg.width;
    canvas.height = frameImg.height;

    ctx.drawImage(photoImg, 0, 0, frameImg.width, frameImg.height);
    ctx.drawImage(frameImg, 0, 0, frameImg.width, frameImg.height);

    return canvas.toDataURL('image/png');
  };

  const mergeImages = async (photoSrc, frameSrc) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const photoImg = await loadImage(photoSrc);
    const frameImg = await loadImage(frameSrc);

    const width = frameImg.width;
    const height = frameImg.height;
    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(photoImg, 0, 0, width, height);
    ctx.drawImage(frameImg, 0, 0, width, height);

    const dataURL = canvas.toDataURL('image/png');
    setMergedImage(dataURL);
  };

  useEffect(() => {
    if (step === 2) {
      mergeImages(yourphoto, photoframe);
    } else if (step === 3) {
      const prepare = async () => {
        const list = await Promise.all(
          userPhotos.map((photo, i) =>
            mergeImagesReturn(photo, photoFrames[i]),
          ),
        );
        setMergedImages(list);
      };
      prepare();
    }
  }, [step]);

  const handleDownload = () => {
    const imageToDownload =
      step === 2 ? mergedImage : mergedImages[currentPage];
    if (!imageToDownload) return;
    const link = document.createElement('a');
    link.href = imageToDownload;
    link.download = `photo-${currentPage + 1}.png`;
    link.click();
  };

  const sliderSettings = {
    dots: true,
    infinite: false,
    speed: 500,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    afterChange: (index) => setCurrentPage(index),
    appendDots: (dots) => {
      const maxVisible = 5;
      const firstLimit = 3;
      const lastLimit = dots.length - 3;

      let start = 0;

      if (currentPage <= firstLimit) {
        start = 0;
      } else if (currentPage >= lastLimit) {
        start = dots.length - maxVisible;
      } else {
        start = currentPage - Math.floor(maxVisible / 2);
      }

      const visibleDots = dots.slice(start, start + maxVisible);

      return <DotWrapper>{visibleDots}</DotWrapper>;
    },
    customPaging: (i) => <Dot isActive={i === currentPage} />,
  };

  return (
    <Overlay>
      <ModalBox>
        <ModalHeader>
          <CloseButton onClick={onClose}>
            <BackIcon src={backicon} alt="뒤로가기" />
          </CloseButton>
          <Title>{step === 2 ? '그때의 모습' : '나의 일상'}</Title>
        </ModalHeader>

        <Content>
          <canvas ref={canvasRef} style={{ display: 'none' }} />
          {step === 2 && mergedImage && (
            <MergedImage src={mergedImage} alt="합쳐진 이미지" />
          )}

          {step === 3 && mergedImages.length > 0 && (
            <StyledSlider {...sliderSettings}>
              {mergedImages.map((img, i) => (
                <Slide key={i}>
                  <MergedImage src={img} alt={`슬라이드 ${i}`} />
                </Slide>
              ))}
            </StyledSlider>
          )}
        </Content>

        <DownloadButton onClick={handleDownload}>다운로드 받기</DownloadButton>
      </ModalBox>
    </Overlay>
  );
};

export default Modal;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ModalBox = styled.div`
  display: flex;
  flex-direction: column;
  background: white;
  width: 90%;
  height: 95%;
  border-radius: 20px;
  text-align: center;
  animation: fadeIn 0.4s ease;
  justify-content: space-between;
  align-items: center;
`;

const ModalHeader = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  margin-top: 45px;
`;

const CloseButton = styled.div`
  position: absolute;
  top: -1px;
  left: -100px;
  cursor: pointer;
`;

const BackIcon = styled.img`
  width: 20px;
  height: 25px;
`;

const Title = styled.h2`
  flex: 1;
  text-align: center;
  font-family: Freesentation;
  font-size: 22px;
  color: #858784;
`;

const Content = styled.div`
  font-size: 16px;
  color: #666;
  line-height: 1.6;
  white-space: pre-line;
  width: 100%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
`;

const DownloadButton = styled.button`
  margin-bottom: 20px;
  background-color: #efefef;
  color: #858784;
  border: none;
  width: 80vw;
  height: 5.9vh;
  // padding: 15px 90px;
  border-radius: 10px;
  cursor: pointer;
  font-family: Freesentation;
  font-size: 20px;
  font-weight: 600;
  box-shadow: 0px 0px 2px rgba(0, 0, 0, 0.25);
`;

const MergedImage = styled.img`
  max-width: 100%;
  // height: auto;
`;

const StyledSlider = styled(Slider)`
  width: 100vw;
  height: 470px;
  .slick-slide {
    width: 90vw;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .slick-dots {
    position: relative;
    // margin-top: 20px; /* 슬라이드와의 간격 추가 */
    display: flex !important;
    justify-content: center;
    gap: 0px; /* dot 간격 조절 */
    padding-bottom: 10px;
  }
  .slick-dots li button:before {
    font-size: 8px;
    color: #c4c4c4; /* dot 색상 */
    opacity: 1;
  }
  .slick-dots li.slick-active button:before {
    color: #858784; /* 활성화된 dot 색상 */
  }
`;

const Slide = styled.div`
  width: 100vw;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const DotWrapper = styled.ul`
  display: flex;
  justify-content: center;
  gap: 6px;
  list-style: none;
  padding: 10px 0;
  overflow: hidden;
  width: 80vw;
  max-width: 120px; /* 최대 5개 도트 기준 */
  margin: 0 auto;
  transition: transform 0.3s ease;
`;

const Dot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 0%;
  background-color: ${({ isActive }) => (isActive ? '#858784' : '#efefef')};
  transition: background-color 0.2s;
`;
