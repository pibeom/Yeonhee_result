import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Dialogue from '../components/Dialogue.jsx';
import NumberKeypad from '../components/NumberKeypad.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import image from '../assets/images/keyhole.png';
import DatePickerSpinner from '../components/DatePickerSpinner.jsx';
import NameInput from '../components/NameInput.jsx';
import LoadingButton from '../components/LoadingButton.jsx';
import LightTransition from '../components/LightTransition.jsx';
import { motion } from 'framer-motion';

const Intro = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const [showLight, setShowLight] = useState(false);

  const handleTransition = () => {
    setShowLight(true); // 하얀 빛 애니메이션 먼저 시작

    // 애니메이션 끝나고 navigate
    setTimeout(() => {
      navigate('/resultpage', { state: { name } });
    }, 6000);
  };

  const handleComplete = (value) => {
    const nextStep = step + 1;

    if (step === 3) setName(value);
    setStep(nextStep);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 2, ease: 'easeOut' }}
    >
      <Container>
        {step < 4 && (
          <ProgressBarWrapper>
            <ProgressBar step={step} />
          </ProgressBarWrapper>
        )}
        <Content>
          <Logo src={image} alt="Logo" />

          {step === 1 && (
            <Dialogue item={<NumberKeypad onComplete={handleComplete} />} />
          )}
          {step === 2 && (
            <Dialogue
              title={'언제 방문 하셨나요?'}
              item={<DatePickerSpinner onComplete={handleComplete} />}
            />
          )}
          {step === 3 && (
            <Dialogue
              title={'성함을 입력해 주세요.'}
              item={<NameInput onComplete={handleComplete} />}
            />
          )}

          {step === 4 && (
            <FinalContainer>
              <FinalName>{name}</FinalName>
            </FinalContainer>
          )}
          {step === 4 && (
            <ButtonWapper>
              <LoadingButton onComplete={handleTransition} />
              {showLight && <LightTransition />}
            </ButtonWapper>
          )}
        </Content>
      </Container>
    </motion.div>
  );
};

export default Intro;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #f8f9fa;
  width: 100%;
  height: 50%;
  position: relative;
`;

const ProgressBarWrapper = styled.div`
  position: absolute;
  top: 10px;
  width: 100%;
  display: flex;
  justify-content: center;
  z-index: 10;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 15vh;
  height: 85vh;
`;

const Logo = styled.img`
  width: 100px;
  height: auto;
  padding-top: 150px;
  margin: 0px 0px 130px 55px;
`;

const FinalContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  align-items: center;
  // height: 50%;
`;

const FinalName = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  color: #858784;
  text-align: center;
`;

const ButtonWapper = styled.div`
  position: absolute;
  bottom: 20px;
`;
