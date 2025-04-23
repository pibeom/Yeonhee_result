import React from 'react';
import { motion } from 'framer-motion';

const positions = {
  1: [146, 0],
  2: [130, 78],
  3: [0, 19],
  4: [74, 110],
  5: [172, 154],
  6: [195, 201],
  7: [154, 245],
  8: [87, 295],
  9: [21, 315],
  10: [35, 380],
  11: [116, 369],
  12: [160, 527],
  13: [129, 570],
  14: [47, 478],
  15: [67, 580],
  16: [160, 657],
  17: [152, 720],
  18: [90, 667],
  19: [134, 767],
  20: [58, 738],
};

const groupColors = {
  A: '#fff27a',
  B: '#90ee90',
  C: '#ffabe5',
  D: '#86efff',
};

const starBox = [
  { text: '엄마 아빠', group: 'A' },
  { text: '인정', group: 'B' },
  { text: '변함없는 응원', group: 'D' },
  { text: '할머니 할아버지', group: 'A' },
  { text: '자신감', group: 'C' },
  { text: '배려', group: 'B' },
  { text: '신나는 여행', group: 'D' },
  { text: '형제자매', group: 'A' },
  { text: '친구', group: 'A' },
  { text: '좋은 이웃', group: 'A' },
  { text: '매력', group: 'C' },
  { text: '선생님', group: 'A' },
  { text: '롤모델', group: 'A' },
  { text: '지혜', group: 'B' },
  { text: '눈부신 미소', group: 'D' },
  { text: '열정', group: 'C' },
  { text: '위로', group: 'B' },
  { text: '만화캐릭터', group: 'A' },
  { text: '신뢰', group: 'B' },
  { text: '반려동물', group: 'A' },
];

const fadeInVariant = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const ConstellationSVG = ({ data = starBox }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="300"
      height="800"
      fill="none"
    >
      {data.map((item, index) => {
        const id = index + 1;
        const [x, y] = positions[id] ?? [0, 0];
        const color = groupColors[item.group] || '#fff';

        if (!item.text) return null;

        return (
          <motion.g
            key={`star-${id}`}
            initial="hidden"
            animate="visible"
            variants={fadeInVariant}
            transition={{ duration: 1, delay: index * 0.3 }}
          >
            {/* 예시로 starA 요소 */}
            {id === 1 && (
              <>
                <path
                  transform="translate(40, 20)"
                  filter="url(#blurFilter)"
                  stroke="#fff"
                  d="M97.265 55.172 L54.225 31.2 L17 35.294 L90.286 92.004 L103.663 76.804 L97.265 55.172 Z"
                />
                <path
                  transform="translate(40, 20)"
                  filter="url(#blurFilter)"
                  stroke="#fff"
                  d="M97.265 55.172 L129.837 44.648"
                />
                <path
                  transform="translate(40, 20)"
                  filter="url(#blurFilter)"
                  stroke="#fff"
                  d="M129.837 44.648 L162.99 16"
                />
                <path
                  transform="translate(40, 20)"
                  filter="url(#blurFilter)"
                  stroke="#fff"
                  d="M129.837 44.648 L135.071 62.772"
                />

                <circle
                  cx="162.5"
                  cy="16.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="135.5"
                  cy="61.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="16.5"
                  cy="35.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="97.5"
                  cy="54.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="130"
                  cy="44.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="90.5"
                  cy="91.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
              </>
            )}

            {id === 5 && (
              <>
                <path
                  transform="translate(40, 20)"
                  filter="url(#blurFilter)"
                  stroke="#fff"
                  d="M188 170.933 V214.782 L169.388 230.567"
                />

                <circle
                  cx="188.5"
                  cy="170.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="135.5"
                  cy="61.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="188.5"
                  cy="214.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="97.5"
                  cy="54.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="130"
                  cy="44.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
                <circle
                  cx="90.5"
                  cy="91.5"
                  r="3.5"
                  fill="#fff"
                  filter="url(#blurFilter)"
                  transform="translate(40, 20)"
                />
              </>
            )}

            <text
              x={x + 56}
              y={y + 24}
              fontSize="13"
              fontWeight="100"
              fill={color}
              textAnchor="middle"
            >
              {item.text}
            </text>
          </motion.g>
        );
      })}

      <defs>
        <filter id="blurFilter" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
        </filter>
      </defs>
    </svg>
  );
};

export default ConstellationSVG;
