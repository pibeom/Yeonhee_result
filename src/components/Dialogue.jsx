import React from 'react';
import styled from 'styled-components';

const Dialogue = ({ title, item, onClose }) => {
  return (
    <Overlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <Card>
          <CardTitle>{title}</CardTitle>
          <CardItem>{item}</CardItem>
          {/* <CardButton onClick={onClose}>닫기</CardButton> */}
        </Card>
      </ModalContainer>
    </Overlay>
  );
};

export default Dialogue;

// 스타일 정의
const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  // background-color: rgba(0, 0, 0, 0.2);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 999;
`;

const ModalContainer = styled.div`
  background: #efefef;
  width: 100vw;
  // max-width: 400px;
  min-width: 320px;
  border-radius: 20px 20px 0 0;
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 400px;
  justify-content: flex-end;
`;

const CardTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 20px;
  font-weight: 600;
  color: #858784;
`;

const CardItem = styled.div`
  font-family: 'Freesentation';
  font-size: 20px;
  font-weight: 600;
  // height: 299px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

// const CardButton = styled.button`
//   background-color: #e1e1e1;
//   color: #858784;
//   width: 70%;
//   border: none;
//   padding: 10px 15px;
//   margin: 10px 0px;
//   cursor: pointer;
//   border-radius: 10px;
//   font-family: 'Freesentation';
//   font-size: 20px;
//   font-weight: 600;

//   &:hover {
//     background-color: #3f3f3f;
//     color: white;
//   }
// `;
