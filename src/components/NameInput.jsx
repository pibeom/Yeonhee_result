import React, { useState } from 'react';
import './NameInput.css';

const NameInput = ({ onComplete }) => {
  const [name, setName] = useState('');

  const handleChange = (e) => {
    setName(e.target.value);
  };

  const handleSubmit = () => {
    if (name.trim() === '') {
      alert('이름을 입력해 주세요.');
      return;
    }
    console.log('입력된 이름:', name);
    if (onComplete) onComplete(name); // ✅ 입력 완료 시 다음 단계로
  };

  return (
    <div className="name-input-container">
      <input
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="이름을 입력해 주세요."
        className="name-input"
      />
      <button onClick={handleSubmit} className="name-submit-button">
        입력 완료
      </button>
    </div>
  );
};

export default NameInput;
