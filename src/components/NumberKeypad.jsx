import React, { useState } from 'react';
import styled from 'styled-components';

const NumberKeypad = ({ onChange, onComplete }) => {
  const [inputValue, setInputValue] = useState('');

  const handleNumberClick = (num) => {
    const newValue = inputValue + num;
    setInputValue(newValue);
    if (onChange) onChange(newValue);
  };

  const handleDelete = () => {
    const newValue = inputValue.slice(0, -1);
    setInputValue(newValue);
    if (onChange) onChange(newValue);
  };

  const handleComplete = () => {
    if (inputValue === '') {
      alert('번지수를 입력해 주세요.');
      return;
    }
    if (onComplete) onComplete(inputValue);
  };

  return (
    <Container>
      <Display>{inputValue || '번지수를 입력해 주세요.'}</Display>
      <Buttons>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0].map((key, index) => (
          <Button
            key={index}
            onClick={() => {
              if (key === '⌫') handleDelete();
              else handleNumberClick(key);
            }}
          >
            {key}
          </Button>
        ))}
      </Buttons>
      <CompleteButton onClick={handleComplete}>입력 완료</CompleteButton>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  padding: 10px;
  background: #efefef;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Display = styled.div`
  width: 90%;
  padding: 10px;
  background: #efefef;
  text-align: center;
  font-family: 'Freesentation';
  font-size: 20px;
  font-weight: 600;
  border-radius: 5px;
  margin-bottom: 30px;
  color: #858784;
`;

const Buttons = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
`;

const Button = styled.button`
  width: 100px;
  height: 50px;
  color: #858784;
  font-family: 'Freesentation';
  font-size: 20px;
  font-weight: 600;
  border: none;
  background: #efefef;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #ddd;
  }

  &:active {
    background: #bbb;
  }
`;

const CompleteButton = styled.button`
  background-color: #e1e1e1;
  color: #858784;
  width: 330px;
  height: 50px;
  max-width: 330px;
  border: none;
  padding: 10px 15px;
  margin: 10px 0px;
  cursor: pointer;
  border-radius: 10px;
  font-family: 'Freesentation';
  font-size: 20px;
  font-weight: 600;

  &:hover {
    background-color: #3f3f3f;
    color: white;
  }
`;

export default NumberKeypad;
