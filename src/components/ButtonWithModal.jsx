import React, { useState } from 'react';
import PagenationModal from './PagenationModal';
import styled from 'styled-components';

const ButtonWithModal = ({
  buttonText = '다른 버디 유형이 궁금하다면!',
  cards = [],
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <OpenButton onClick={() => setIsOpen(true)}>{buttonText}</OpenButton>
      <PagenationModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        cards={cards}
      />
    </>
  );
};

const OpenButton = styled.button`
  width: 220px;
  height: 40px;
  border-radius: 20px 20px 0px 20px;
  border: 2px solid white;
  background: transparent;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

export default ButtonWithModal;
