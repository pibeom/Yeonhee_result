import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import Dialogue from '../components/Dialogue.jsx';
// import NumberKeypad from '../components/NumberKeypad.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import image from '../assets/images/keyhole.png';
// import DatePickerSpinner from '../components/DatePickerSpinner.jsx';
import NameInput from '../components/NameInput.jsx';
import LoadingButton from '../components/LoadingButton.jsx';
import LightTransition from '../components/LightTransition.jsx';
import { motion } from 'framer-motion';
import PasswordInput from '../components/PasswordInput.jsx';

const Intro = () => {
  const [step, setStep] = useState(1);
  // const [address, setAddress] = useState('');
  // const [date, setDate] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showLight, setShowLight] = useState(false);
  const navigate = useNavigate();

  // 최종 단계에서 서버 요청 및 라우팅
  const handleSubmit = async () => {
    if (!password || !name) {
      alert('모든 정보를 입력해주세요.');
      return;
    }

    try {
      // const formattedDate =
      //   typeof date === 'string' ? date : date.toISOString().split('T')[0]; // YYYY-MM-DD 포맷

      const response = await fetch(
        `/WWW/checkIDX.cfm?uuid=${encodeURIComponent(password)}&name=${encodeURIComponent(name)}`,
      );

      if (!response.ok) {
        throw new Error('응답 상태 오류');
      }

      const text = await response.text();
      const idx_user = text.trim();

      if (!idx_user || idx_user === '0') {
        alert('해당 정보로 조회된 유저가 없습니다.');
        return;
      }

      setShowLight(true);
      setTimeout(() => {
        navigate('/resultpage', {
          state: { name, idx_user },
        });
      }, 6000);
    } catch (err) {
      console.error('서버 요청 중 오류:', err);
      alert('서버 요청 중 오류가 발생했습니다.');
    }
  };

  const handleComplete = (value) => {
    if (step === 1) setPassword(value);
    if (step === 2) setName(value);
    // if (step === 3) setName(value);
    setStep(step + 1);
  };

  return (
    <Container
      as={motion.div}
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 2, ease: 'easeOut' }}
    >
      {step < 3 && (
        <ProgressBarWrapper>
          <ProgressBar step={step} />
        </ProgressBarWrapper>
      )}

      <Content>
        <Logo src={image} alt="Logo" />

        {step === 1 && (
          <Dialogue
            title={'마음카드에 적힌\n PASSWORD 를 입력해 주세요.'}
            item={<PasswordInput onComplete={handleComplete} />}
          />
        )}
        {step === 2 && (
          <Dialogue
            // title={'마음카드에 적힌\n 이름을 입력해 주세요.'}
            item={<NameInput onComplete={handleComplete} />}
          />
        )}

        {step === 3 && (
          <FinalContainer>
            <FinalName>{name}</FinalName>
          </FinalContainer>
        )}
        {step === 3 && (
          <ButtonWapper>
            <LoadingButton onComplete={handleSubmit} />
            {showLight && <LightTransition />}
          </ButtonWapper>
        )}
      </Content>
    </Container>
  );
};

export default Intro;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #f8f9fa;
  width: 390px;
  min-width: 320px;
  height: 100vh;
  overflow: hidden;
  position: relative;
`;

const ProgressBarWrapper = styled.div`
  position: absolute;
  top: 10px;
  width: 100%;
  // max-width: 380px;
  // min-width: 320px;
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
  margin: 0px 0px 15vh 55px;
`;

const FinalContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  align-items: center;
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
