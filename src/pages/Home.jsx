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
  height: 844px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f8f9fa;
`;

const HomeImage = styled.img`
  max-width: 80%;
  max-height: 50%;
  cursor: pointer;
`;

export default Home;
