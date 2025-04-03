import React, { useState } from 'react';
import './NumberKeypad.css';

const NumberKeypad = ({ onChange }) => {
  const [inputValue, setInputValue] = useState('');

  // 숫자 버튼 클릭 시
  const handleNumberClick = (num) => {
    const newValue = inputValue + num;
    setInputValue(newValue);
    if (onChange) onChange(newValue); // 부모 컴포넌트에 값 전달
  };

  // 삭제 버튼 클릭 시
  const handleDelete = () => {
    const newValue = inputValue.slice(0, -1);
    setInputValue(newValue);
    if (onChange) onChange(newValue);
  };

  return (
    <div className="keypad-container">
      <div className="keypad-display">
        {inputValue || '번지수를 입력해 주세요.'}
      </div>
      <div className="keypad-buttons">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✔'].map((key, index) => (
          <button
            key={index}
            className="keypad-button"
            onClick={() => {
              if (key === '⌫') handleDelete();
              else if (key === '✔') alert(`입력 완료: ${inputValue}`);
              else handleNumberClick(key);
            }}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NumberKeypad;
