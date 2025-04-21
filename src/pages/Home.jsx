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
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.4 }}
      />
    </Container>
  );
};

const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  align-content: center;
  background-color: #f8f9fa;
`;

const HomeImage = styled.img`
  max-width: 100%;
  max-height: 100%;
  cursor: pointer;

  animation: fadein 10s ;

  @keyframes fadein {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
  }
`;

export default Home;
