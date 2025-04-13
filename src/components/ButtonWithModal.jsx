import React, { useState } from 'react';
import PaginationModal from './PaginationModal';
import styled from 'styled-components';

const OpenButton = styled.button`
  width: 220px;
  height: 40px;
  border-radius: 9999px;
  border: 1.5px solid white;
  background: transparent;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const ButtonWithModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <OpenButton onClick={() => setIsOpen(true)}>
        다른 버디 유형이 궁금하다면!
      </OpenButton>
      <PaginationModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export default ButtonWithModal;
