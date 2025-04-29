import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import Slider from 'react-slick';

import photoframe from '../assets/images/photoframe.png';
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

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Modal = ({ step, onClose, myPhoto, urPhoto }) => {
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
  const photoConfigs = [
    {
      x: 35,
      y: 70,
      width: 304,
      height: 412,
      rotate: 0,
      flipH: false,
      flipV: false,
    }, // 1번 사진 위치
    {
      x: -10,
      y: 40,
      width: 314,
      height: 422,
      rotate: 0,
      flipH: false,
      flipV: false,
    }, // 2번 사진 위치
    {
      x: -1,
      y: 100,
      width: 231,
      height: 331,
      rotate: 0,
      flipH: false,
      flipV: false,
    }, // 3번 사진 위치
    {
      x: 70,
      y: 70,
      width: 174,
      height: 282,
      rotate: 0,
      flipH: true,
      flipV: false,
    }, // 4번 사진 위치
    {
      x: 35,
      y: 82,
      width: 230,
      height: 330,
      rotate: 0,
      flipH: false,
      flipV: false,
    }, // 5번 사진 위치
    {
      x: 30,
      y: 145,
      width: 244,
      height: 352,
      rotate: 0,
      flipH: false,
      flipV: false,
    }, // 6번 사진 위치
    {
      x: 3,
      y: 155,
      width: 244,
      height: 352,
      rotate: 0,
      flipH: false,
      flipV: false,
    }, // 7번 사진 위치
    {
      x: 70,
      y: 105,
      width: 154,
      height: 262,
      rotate: 90,
      flipH: false,
      flipV: false,
    }, // 8번 사진 위치
    {
      x: 45,
      y: 150,
      width: 184,
      height: 272,
      rotate: 0,
      flipH: false,
      flipV: false,
    }, // 9번 사진 위치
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

  const mergeImagesReturn = async (photoSrc, frameSrc, config) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    const photoImg = await loadImage(photoSrc);
    const frameImg = await loadImage(frameSrc);

    canvas.width = frameImg.width;
    canvas.height = frameImg.height;

    const { x, y, width, height, rotate, flipH, flipV } = config;

    ctx.save(); // 현재 상태 저장

    // 캔버스 중심 기준으로 회전/반전 조정
    ctx.translate(x + width / 2, y + height / 2); // 중심 이동

    const angleInRad = (rotate * Math.PI) / 180;
    ctx.rotate(angleInRad); // 회전

    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1); // 좌우/상하 반전

    // 이미지 그리기 (이제 중심 기준)
    ctx.drawImage(photoImg, -width / 2, -height / 2, width, height);

    ctx.restore(); // 이전 상태로 되돌리기

    // 프레임은 항상 원래 위치에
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
    if (step === 2 && myPhoto) {
      mergeImages(myPhoto, photoframe);
    } else if (step === 4 && urPhoto?.length > 0) {
      const prepare = async () => {
        const list = await Promise.all(
          urPhoto.map((photo, i) =>
            mergeImagesReturn(photo, photoFrames[i], photoConfigs[i]),
          ),
        );
        setMergedImages(list);
      };

      prepare();
    }
  }, [step, myPhoto, urPhoto]);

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
      const maxVisible = 10;
      const firstLimit = 10;
      const lastLimit = dots.length;

      let start = 0;
      if (currentPage <= firstLimit) {
        start = 0;
      } else if (currentPage >= lastLimit) {
        start = dots.length - maxVisible;
      } else {
        start = currentPage - Math.floor(maxVisible);
      }

      const visibleDots = dots.slice(start, start + maxVisible);

      return <DotWrapper>{visibleDots}</DotWrapper>;
    },
    customPaging: (i) => <Dot isActive={i === currentPage} />,
  };
  console.log('myPhoto in modal:', myPhoto);
  return (
    <Overlay>
      <ModalBox>
        <ModalHeader>
          <CloseButton onClick={onClose}>
            <BackIcon src={backicon} alt="뒤로가기" />
          </CloseButton>
          <Title>
            {step === 2
              ? '그때의 모습'
              : step === 3
                ? '안녕, i'
                : step === 4
                  ? '나의 일상'
                  : ''}
          </Title>
        </ModalHeader>

        <Content>
          <canvas ref={canvasRef} style={{ display: 'none' }} />
          {step === 2 && mergedImage && (
            <MergedImage src={mergedImage} alt="합쳐진 이미지" />
          )}
          {step === 3 && <p>나의일기 페이지</p>}

          {step === 4 && mergedImages.length > 0 && (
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
  width: 100%;
  height: 100%;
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
  max-height: 680px;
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
  border-radius: 10px;
  cursor: pointer;
  font-family: Freesentation;
  font-size: 20px;
  font-weight: 600;
  box-shadow: 0px 0px 2px rgba(0, 0, 0, 0.25);
`;

const MergedImage = styled.img`
  max-width: 100%;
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
    display: flex !important;
    justify-content: center;
    gap: 0px;
    padding-bottom: 10px;
    bottom: 0px;
  }
  .slick-dots li button:before {
    font-size: 8px;
    color: #c4c4c4;
    opacity: 1;
  }
  .slick-dots li.slick-active button:before {
    color: #858784;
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
  width: 200px;
  max-width: 200px;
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
