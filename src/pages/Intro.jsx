import React, { useState } from 'react';
import './Intro.css';
import Dialogue from '../components/Dialogue.jsx';
import NumberKeypad from '../components/NumberKeypad.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import image from '../assets/images/keyhole.png';
import DatePickerSpinner from '../components/DatePickerSpinner.jsx';
import NameInput from '../components/NameInput.jsx';
import LoadingButton from '../components/LoadingButton.jsx';

const Intro = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(''); // 입력된 성함 저장

  // 입력 완료 핸들러
  const handleComplete = (value) => {
    console.log('입력값:', value);

    if (step === 3) {
      setName(value); // 성함 저장
    }

    setStep((prevStep) => prevStep + 1);
  };

  return (
    <div className="container">
      {/* ✅ step이 4 미만일 때만 ProgressBar 표시 */}
      {step < 4 && <ProgressBar step={step} />}

      <img src={image} alt="Logo" className="logo" />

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

      {/* ✅ step이 4가 되면 성함과 로딩 버튼 표시 */}
      {step === 4 && (
        <div className="final-container">
          <h2 className="final-name">{name}</h2>
          <LoadingButton />
        </div>
      )}
    </div>
  );
};

export default Intro;
