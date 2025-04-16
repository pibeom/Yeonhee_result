import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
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

const Modal = ({ step, onClose }) => {
  const canvasRef = useRef(null);
  const [mergedImage, setMergedImage] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const startX = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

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
      mergeImages(userPhotos[currentPage], photoFrames[currentPage]);
    }
  }, [step, currentPage]);

  const handleDownload = () => {
    if (!mergedImage) return;
    const link = document.createElement('a');
    link.href = mergedImage;
    link.download = `photo-${currentPage + 1}.png`;
    link.click();
  };

  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    setIsDragging(true);
  };

  const handleTouchEnd = (e) => {
    if (!isDragging) return;
    setIsDragging(false);

    const endX = e.changedTouches[0].clientX;
    const deltaX = startX.current - endX;

    if (deltaX > 50 && currentPage < 8) {
      setCurrentPage((prev) => prev + 1);
    } else if (deltaX < -50 && currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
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

        <Content onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <canvas ref={canvasRef} style={{ display: 'none' }} />
          {mergedImage && <MergedImage src={mergedImage} alt="합쳐진 이미지" />}
        </Content>

        {step === 3 && (
          <DotPagination>
            {userPhotos.map((_, i) => (
              <Dot key={i} active={i === currentPage} />
            ))}
          </DotPagination>
        )}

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
  height: 90%;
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
  margin: 20px 0;
  width: 100%;
  display: flex;
  justify-content: center;
`;

const DownloadButton = styled.button`
  display: flex;
  margin-bottom: 20px;
  background-color: #efefef;
  color: #858784;
  border: none;
  padding: 10px 90px;
  border-radius: 10px;
  cursor: pointer;
  font-family: Freesentation;
  font-size: 20px;
  font-weight: 600;
  align-items: center;
  justify-content: center;
`;

const MergedImage = styled.img`
  max-width: 100%;
  height: auto;
`;

const DotPagination = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
  margin-bottom: 10px;
`;

const Dot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${({ active }) => (active ? '#97B6D3' : '#ccc')};
  transition: background-color 0.3s;
`;
