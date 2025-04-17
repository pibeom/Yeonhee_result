import React from 'react';

const positions = {
  1: [320, 50],
  2: [260, 80],
  3: [190, 200],
  4: [240, 300],
  5: [210, 330],
  6: [300, 500],
  7: [170, 600],
  8: [280, 630],
  9: [180, 230],
  10: [220, 480],
  11: [120, 670],
  12: [270, 310],
  13: [270, 480],
  14: [250, 670],
  15: [200, 40],
  16: [290, 70],
  17: [200, 250],
  18: [180, 310],
  19: [210, 440],
  20: [220, 600],
};

const groupColors = {
  A: '#fff27a',
  B: '#90ee90',
  C: '#ffabe5',
  D: '#86efff',
};

const sampleText = [
  // A 그룹
  { text: '엄마 아빠', group: 'A', index: 1 },
  { text: '할머니 할아버지', group: 'A', index: 2 },
  { text: '형제자매', group: 'A', index: 3 },
  { text: '친구', group: 'A', index: 4 },
  { text: '좋은 이웃', group: 'A', index: 5 },
  { text: '선생님', group: 'A', index: 6 },
  { text: '롤모델', group: 'A', index: 7 },
  { text: '만화캐릭터', group: 'A', index: 8 },
  { text: '반려동물', group: 'A', index: 9 },
  { text: '애착장난감', group: 'A', index: 10 },

  // B 그룹
  { text: '사랑', group: 'B', index: 11 },
  { text: '배려', group: 'B', index: 12 },
  { text: '인정', group: 'B', index: 13 },
  { text: '기다림', group: 'B', index: 14 },
  { text: '용서', group: 'B', index: 15 },
  { text: '신뢰', group: 'B', index: 16 },
  { text: '희생', group: 'B', index: 17 },
  { text: '위로', group: 'B', index: 18 },
  { text: '지혜', group: 'B', index: 19 },
  { text: '돌봄', group: 'B', index: 20 },

  // C 그룹
  //   { text: '체력', group: 'C', index: 21 },
  //   { text: '매력', group: 'C', index: 22 },
  //   { text: '자신감', group: 'C', index: 23 },
  //   { text: '용기', group: 'C', index: 24 },
  //   { text: '목표의식', group: 'C', index: 25 },
  //   { text: '낙천성', group: 'C', index: 26 },
  //   { text: '열정', group: 'C', index: 27 },
  //   { text: '끈기', group: 'C', index: 28 },
  //   { text: '감사', group: 'C', index: 29 },
  //   { text: '회복력', group: 'C', index: 30 },

  // D 그룹
  //   { text: '따뜻한 이불', group: 'D', index: 31 },
  //   { text: '맛있는 밥 냄새', group: 'D', index: 32 },
  //   { text: '깨끗한 우리집', group: 'D', index: 33 },
  //   { text: '아늑한 품속', group: 'D', index: 34 },
  //   { text: '눈부신 미소', group: 'D', index: 35 },
  //   { text: '사랑의 손편지', group: 'D', index: 36 },
  //   { text: '포근한 위로', group: 'D', index: 37 },
  //   { text: '변함없는 응원', group: 'D', index: 38 },
  //   { text: '신나는 여행', group: 'D', index: 39 },
  //   { text: '우연한 행운', group: 'D', index: 40 },
];

const ConstellationSVG = ({ data = sampleText }) => {
  return (
    <svg
      width="390"
      height="844"
      viewBox="0 0 390 844"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 선 연결 - 예시는 1-2, 2-16 같은 식으로 하드코딩 or 데이터화 가능 */}
      <line x1="320" y1="50" x2="260" y2="80" stroke="white" strokeWidth="1" />
      {/* 나머지 선도 여기에... */}

      {/* 점 & 텍스트 */}
      {data.map(({ text, group, index }) => {
        const [x, y] = positions[index];
        return (
          <g key={index}>
            <circle cx={x} cy={y} r={3} fill="white" />
            <text
              x={x}
              y={y - 10}
              fontSize="12"
              fill={groupColors[group]}
              textAnchor="middle"
            >
              {text}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export default ConstellationSVG;
