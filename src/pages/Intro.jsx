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

const Intro = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleComplete = (value) => {
    const nextStep = step + 1;

    if (nextStep === 4) {
      // value로 바로 넘겨주기
      navigate('/resultpage', { state: { name: value } });
    } else {
      if (step === 3) setName(value); // 상태 저장은 유지해도 무방
      setStep(nextStep);
    }
  };

  return (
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
            <LoadingButton />
          </FinalContainer>
        )}
      </Content>
    </Container>
  );
};

export default Intro;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #f8f9fa;
  width: 100%;
  min-height: 100vh;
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
  margin-top: 120px;
`;

const Logo = styled.img`
  width: 100px;
  height: auto;
  padding-top: 150px;
  margin: 0px 0px 130px 55px;
`;

const FinalContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 275px;
`;

const FinalName = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  color: #858784;
  text-align: center;
`;
