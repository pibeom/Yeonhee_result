import React, { useState } from 'react';
import './NumberKeypad.css';

const NumberKeypad = ({ onChange, onComplete }) => {
  const [inputValue, setInputValue] = useState('');

  // 숫자 버튼 클릭
  const handleNumberClick = (num) => {
    const newValue = inputValue + num;
    setInputValue(newValue);
    if (onChange) onChange(newValue);
  };

  // 삭제 버튼 클릭
  const handleDelete = () => {
    const newValue = inputValue.slice(0, -1);
    setInputValue(newValue);
    if (onChange) onChange(newValue);
  };

  // 입력 완료 클릭
  const handleComplete = () => {
    if (onComplete) onComplete(inputValue); // 다음 모달 호출
  };

  return (
    <div className="keypad-container">
      <div className="keypad-display">
        {inputValue || '번지수를 입력해 주세요.'}
      </div>
      <div className="keypad-buttons">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map((key, index) => (
          <button
            key={index}
            className="keypad-button"
            onClick={() => {
              if (key === '⌫') handleDelete();
              else handleNumberClick(key);
            }}
          >
            {key}
          </button>
        ))}
      </div>

      {/* 입력 완료 버튼을 하단에 별도로 배치 */}
      <button className="keypad-complete-button" onClick={handleComplete}>
        입력 완료
      </button>
    </div>
  );
};

export default NumberKeypad;
