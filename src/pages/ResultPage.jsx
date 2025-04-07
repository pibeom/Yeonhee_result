import React from 'react';
// import { useNavigate } from 'react-router-dom';
import NivoSemiGauge from '../components/NivoSemiGauge';
import './ResultPage.css';

const ResultPage = () => {
  //   const navigate = useNavigate();

  //   const handleClick = () => {
  //     navigate('/intro');
  //   };

  return (
    <div className="container">
      <p>나는 어떤 사람일까?</p>
      <NivoSemiGauge value={62} unit="점" />
    </div>
  );
};

export default ResultPage;
