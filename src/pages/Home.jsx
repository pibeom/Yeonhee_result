import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import image from '../assets/images/home.png';

const Home = () => {
  const navigate = useNavigate(); // 페이지 이동을 위한 훅

  const handleClick = () => {
    navigate('/intro'); // "/intro" 페이지로 이동
  };

  return (
    <div className="container">
      <img
        src={image}
        alt="Home"
        className="home-image"
        onClick={handleClick} // 클릭 이벤트 추가
        style={{ cursor: 'pointer' }} // 마우스 오버 시 클릭 가능하게 변경
      />
    </div>
  );
};

export default Home;
