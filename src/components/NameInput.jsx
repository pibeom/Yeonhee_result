import React, { useState } from 'react';
import styled from 'styled-components';

const NameInput = ({ onComplete }) => {
  const [name, setName] = useState('');

  const handleChange = (e) => {
    setName(e.target.value);
  };

  const handleSubmit = () => {
    if (name.trim() === '') {
      alert('성함을 입력해 주세요.');
      return;
    }
    console.log('입력된 이름:', name);
    if (onComplete) onComplete(name);
  };

  return (
    <Container>
      <Input
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="성함을 입력해 주세요."
      />
      <SubmitButton onClick={handleSubmit}>입력 완료</SubmitButton>
    </Container>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px 15px;
  width: 330px;
`;

const Input = styled.input`
  width: 100%;
  max-width: 260px;
  padding: 15px 0px;
  margin: 0px 0px 150px 0px;
  font-size: 20px;
  border: none;
  border-radius: 5px;
  outline: none;
  text-align: center;
  box-shadow: 0px 0px 2px 0px rgb(0 0 0 / 25%);
  background-color: #fafafa;
  font-family: 'Freesentation';
  color: #898784;

  &::placeholder {
    color: #c4c4c4;
    opacity: 1;
  }
`;

const SubmitButton = styled.button`
  background-color: #e1e1e1;
  color: #858784;
  padding: 13px 0px;
  width: 330px;
  font-size: 20px;
  border: none;
  border-radius: 10px;
  box-shadow: 0px 0px 2px 0px rgb(0 0 0 / 25%);
  cursor: pointer;
  font-family: 'Freesentation';
  font-weight: 600;

  &:hover {
    background-color: #858784;
    color: #efefef;
  }
`;

export default NameInput;
