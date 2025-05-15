import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import image from '../assets/images/home.png';
import { motion } from 'framer-motion';

const Home = () => {
  const navigate = useNavigate();
  const [isLeaving, setIsLeaving] = React.useState(false);

  const handleClick = () => {
    setIsLeaving(true);
    setTimeout(() => {
      navigate('/intro');
    }, 600); // 애니메이션 끝나고 이동
  };

  return (
    <Container
      as={motion.div}
      animate={{ opacity: isLeaving ? 0 : 1 }}
      transition={{ duration: 0.5 }}
    >
      <HomeImage
        as={motion.img}
        src={image}
        alt="집이미지"
        onClick={handleClick}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.4 }}
      />
      <Description>나의 집에 노크해 주세요.</Description>
    </Container>
  );
};

const Container = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #f8f9fa;
`;

const HomeImage = styled.img`
  width: 122px;
  height: aouto;
  cursor: pointer;

  animation: fadein 5s ;

  @keyframes fadein {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
  }
`;

const Description = styled.p`
  margin-top: 70px;
  color: #858784;
  font-size: 18px;
  font-weight: 500;

  animation: fadein 5s ;

  @keyframes fadein {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
  }
`;

export default Home;
