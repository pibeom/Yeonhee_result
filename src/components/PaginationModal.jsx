import React, { useState } from 'react';
import styled from 'styled-components';

const pages = [
  '버디 유형 1의 설명입니다.',
  '버디 유형 2의 설명입니다.',
  '버디 유형 3의 설명입니다.',
];

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  background: white;
  border-radius: 16px;
  padding: 24px;
  width: 320px;
  text-align: center;
`;

const PageText = styled.div`
  font-size: 16px;
  color: #333;
  margin-bottom: 16px;
`;

const PaginationWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Button = styled.button`
  padding: 6px 12px;
  font-size: 14px;
  border-radius: 8px;
  border: 1px solid #aaa;
  background: ${props => (props.disabled ? '#eee' : 'white')};
  cursor: ${props => (props.disabled ? 'not-allowed' : 'pointer')};
`;

const CloseButton = styled.button`
  margin-top: 24px;
  font-size: 14px;
  color: #2563eb;
  text-decoration: underline;
  background: none;
  border: none;
  cursor: pointer;
`;

const PaginationModal = ({ isOpen, onClose }) => {
  const [page, setPage] = useState(0);

  if (!isOpen) return null;

  return (
    <Overlay>
      <ModalContainer>
        <PageText>{pages[page]}</PageText>

        <PaginationWrapper>
          <Button disabled={page === 0} onClick={() => setPage(page - 1)}>
            이전
          </Button>
          <span>{page + 1} / {pages.length}</span>
          <Button
            disabled={page === pages.length - 1}
            onClick={() => setPage(page + 1)}
          >
            다음
          </Button>
        </PaginationWrapper>

        <CloseButton onClick={onClose}>닫기</CloseButton>
      </ModalContainer>
    </Overlay>
  );
};

export default PaginationModal;
