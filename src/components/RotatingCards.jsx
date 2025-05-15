// components/RotatingCards.jsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

import pcard01 from '../assets/images/pcard01.png';
import pcard02 from '../assets/images/pcard02.svg';
import pcard03 from '../assets/images/pcard03.svg';
import pcard04 from '../assets/images/pcard04.svg';
import pcard05 from '../assets/images/pcard05.svg';
import pcard06 from '../assets/images/pcard06.svg';
import pcard07 from '../assets/images/pcard07.svg';
import pcard08 from '../assets/images/pcard08.svg';
import pcard09 from '../assets/images/pcard09.svg';

const CARD_COUNT = 9;
const CARD_WIDTH = 149.18;
const CARD_HEIGHT = 230;

const cards = [
  pcard01,
  pcard02,
  pcard03,
  pcard04,
  pcard05,
  pcard06,
  pcard07,
  pcard08,
  pcard09,
];

const RotatingCards = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % CARD_COUNT);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <CardWrapper>
      {Array.from({ length: CARD_COUNT }).map((_, i) => {
        const relativeIndex =
          ((i - offset + CARD_COUNT) % CARD_COUNT) - Math.floor(CARD_COUNT / 2);
        const x = relativeIndex * 170 + 120;
        const y = 1 - 0.2 * relativeIndex ** 2 * 90; // 카드 곡선 궤도90
        const angle = -relativeIndex * 9; // 기울기 각도

        return (
          <Card
            key={i}
            style={{
              transform: `translate(${x}px, ${y}px) rotate(${angle}deg)`,
              zIndex: 100 - Math.abs(relativeIndex),
              opacity: Math.abs(relativeIndex) > 3 ? 0 : 1, // 숨김
            }}
          >
            <CardContent>
              {' '}
              <img
                src={cards[i]}
                alt={`card-${i}`}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '12px',
                  objectFit: 'cover',
                  imageRendering: 'auto',
                }}
              />
            </CardContent>
          </Card>
        );
      })}
    </CardWrapper>
  );
};

export default RotatingCards;

const CardWrapper = styled.div`
  position: absolute;
  width: 100%;
  max-width: 390px;
  height: 350px;
  top: -70px;
  left: 0px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
`;

const Card = styled.div`
  position: absolute;
  left: 0px;
  width: ${CARD_WIDTH}px;
  height: ${CARD_HEIGHT}px;
  transition:
    transform 1s ease,
    opacity 0.5s ease;
`;

const CardContent = styled.div`
  width: 100%;
  height: 100%;
  background: #e0e0e0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
`;
