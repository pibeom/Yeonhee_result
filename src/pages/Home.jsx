import React from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import image from '../assets/images/home.png';

const Home = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/intro');
  };

  return (
    <Container>
      <HomeImage src={image} alt="집이미지" onClick={handleClick} />
    </Container>
  );
};

const Container = styled.div`
  width: 390px;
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
`;

export default Home;
