import React from 'react';
import './Intro.css';
import Dialogue from '../components/Dialogue.jsx';
import NumberKeypad from '../components/NumberKeypad.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import image from '../assets/images/keyhole.png';

const Intro = () => {
  return (
    <div className="container">
      <ProgressBar />
      <img src={image} alt="Logo" className="logo" />
      <Dialogue item={<NumberKeypad />} />
    </div>
  );
};

export default Intro;
