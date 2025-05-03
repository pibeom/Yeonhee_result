import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

const positions = {
  1: [146, 0],
  2: [130, 78],
  3: [0, 19],
  4: [74, 110],
  5: [172, 154],
  6: [195, 201],
  7: [154, 247],
  8: [87, 295],
  9: [21, 315],
  10: [35, 380],
  11: [116, 370],
  12: [160, 527],
  13: [129, 570],
  14: [47, 478],
  15: [67, 580],
  16: [160, 657],
  17: [168, 723],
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
  { text: '엄마 아빠', group: 'A', starkey: 1 },
  { text: '할머니 할아버지', group: 'A', starkey: 2 },
  { text: '형제자매', group: 'A', starkey: 3 },
  { text: '친구', group: 'A', starkey: 4 },
  { text: '좋은 이웃', group: 'A', starkey: 5 },
  { text: '선생님', group: 'A', starkey: 6 },
  { text: '롤모델', group: 'A', starkey: 7 },
  { text: '만화캐릭터', group: 'A', starkey: 8 },
  { text: '반려동물', group: 'A', starkey: 9 },
  { text: '애착장난감', group: 'A', starkey: 10 },
  { text: '사랑', group: 'B', starkey: 11 },
  { text: '배려', group: 'B', starkey: 12 },
  { text: '인정', group: 'B', starkey: 13 },
  { text: '기다림', group: 'B', starkey: 14 },
  { text: '용서', group: 'B', starkey: 15 },
  { text: '신뢰', group: 'B', starkey: 16 },
  { text: '희생', group: 'B', starkey: 17 },
  { text: '위로', group: 'B', starkey: 18 },
  { text: '지혜', group: 'B', starkey: 19 },
  { text: '돌봄', group: 'B', starkey: 20 },
  { text: '체력', group: 'C', starkey: 21 },
  { text: '매력', group: 'C', starkey: 22 },
  { text: '자신감', group: 'C', starkey: 23 },
  { text: '용기', group: 'C', starkey: 24 },
  { text: '목표의식', group: 'C', starkey: 25 },
  { text: '낙천성', group: 'C', starkey: 26 },
  { text: '열정', group: 'C', starkey: 27 },
  { text: '끈기', group: 'C', starkey: 28 },
  { text: '감사', group: 'C', starkey: 29 },
  { text: '회복력', group: 'C', starkey: 30 },
  { text: '따뜻한 이불', group: 'D', starkey: 31 },
  { text: '맛있는 밥 냄새', group: 'D', starkey: 32 },
  { text: '깨끗한 우리집', group: 'D', starkey: 33 },
  { text: '아늑한 품속', group: 'D', starkey: 34 },
  { text: '눈부신 미소', group: 'D', starkey: 35 },
  { text: '사랑의 손편지', group: 'D', starkey: 36 },
  { text: '포근한 위로', group: 'D', starkey: 37 },
  { text: '변함없는 응원', group: 'D', starkey: 38 },
  { text: '신나는 여행', group: 'D', starkey: 39 },
  { text: '우연한 행운', group: 'D', starkey: 40 },
];

// 그룹 순환 정렬 반복되지 않도록
const sortStarBoxByGroupCycle = (data) => {
  const groupOrder = ['A', 'B', 'C', 'D'];
  const groupMap = { A: [], B: [], C: [], D: [] };

  data.forEach((item) => groupMap[item.group].push(item));

  const result = [];
  let exhausted = false;

  while (!exhausted) {
    exhausted = true;
    for (const group of groupOrder) {
      if (groupMap[group].length > 0) {
        result.push(groupMap[group].shift());
        exhausted = false;
      }
    }
  }

  return result;
};

const fadeInVariant = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

// 랜덤 별 생성
const generateTwinklingStars = (count = 50, width = 300, height = 800) => {
  return Array.from({ length: count }, (_, i) => {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const r = Math.random() * 1.5 + 0.5;
    const duration = Math.random() * 2 + 1;
    const delay = Math.random() * 5;
    const opacityFrom = Math.random() * 0.3 + 0.2;
    const opacityTo = Math.random() * 0.5 + 0.5;

    return (
      <motion.circle
        key={`bg-star-${i}`}
        cx={x}
        cy={y}
        r={r}
        fill="#23486A"
        filter="url(#glowFilter)"
        initial={{ opacity: opacityFrom }}
        animate={{ opacity: [opacityFrom, opacityTo, opacityFrom] }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          repeatType: 'loop',
          ease: 'easeInOut',
        }}
      />
    );
  });
};

const ConstellationSVG = forwardRef(
  (
    { data = sortStarBoxByGroupCycle(starBox), inView, validStarKeys = [] },
    ref,
  ) => {
    const backgroundStars = generateTwinklingStars(80);
    const filteredData = data.filter((item) =>
      validStarKeys.includes(item.starkey),
    );
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="300"
        height="800"
        fill="none"
      >
        {/* 반짝이는 배경 별 */}
        <g>{backgroundStars}</g>

        {filteredData.map((item, index) => {
          const id = index + 1;
          const [x, y] = positions[id] ?? [0, 0];
          const color = groupColors[item.group] || '#fff';

          if (!item.text) return null;

          return (
            <motion.g
              key={`star-${id}`}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              variants={fadeInVariant}
              transition={{ duration: 5, delay: index * 0.8 }}
            >
              {/* 별자리 starA */}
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
                  {/*1위치*/}
                  <circle
                    cx="162.5"
                    cy="16.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*2위치*/}
                  <circle
                    cx="135.5"
                    cy="61.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*3위치*/}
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
                  {/*4위치*/}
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
              {/* 별자리 starB */}
              {id === 5 && (
                <>
                  <path
                    transform="translate(40, 20)"
                    filter="url(#blurFilter)"
                    stroke="#fff"
                    d="M188 170.933 V214.782 L169.388 230.567"
                  />
                  {/*5위치*/}
                  <circle
                    cx="188.5"
                    cy="170.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*6위치*/}
                  <circle
                    cx="188.5"
                    cy="214.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*7위치*/}
                  <circle
                    cx="170.5"
                    cy="229.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                </>
              )}
              {/* 별자리 starC */}
              {id === 8 && (
                <>
                  <path
                    transform="translate(40, 20)"
                    filter="url(#blurFilter)"
                    stroke="#fff"
                    d="M103.663 311.249 L37.357 330.543 L51.317 363.283 L114.133 339.312 L122.276 355.098"
                  />
                  {/*8위치*/}
                  <circle
                    cx="103.5"
                    cy="311.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*9위치*/}
                  <circle
                    cx="37.5"
                    cy="331.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*10위치*/}
                  <circle
                    cx="51.5"
                    cy="362.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  <circle
                    cx="113.5"
                    cy="339.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*11위치*/}
                  <circle
                    cx="122.5"
                    cy="355.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                </>
              )}

              {/* 별자리 starD */}
              {id === 12 && (
                <>
                  <path
                    transform="translate(40, 20)"
                    filter="url(#blurFilter)"
                    stroke="#fff"
                    d="M83.306 563.685 L60.041 535.622 L63.531 494.111 L97.265 532.114 L144.959 551.992 L165.316 543.222"
                  />
                  {/*12위치*/}
                  <circle
                    cx="165.5"
                    cy="543.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*13위치*/}
                  <circle
                    cx="145.5"
                    cy="552.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*14위치*/}
                  <circle
                    cx="63.5"
                    cy="494.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*15위치*/}
                  <circle
                    cx="83.5"
                    cy="563.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                </>
              )}

              {/* 별자리 starE */}
              {id === 16 && (
                <>
                  <path
                    transform="translate(40, 20)"
                    filter="url(#blurFilter)"
                    stroke="#fff"
                    d="M176.367 673.599 L168.224 697.57 L154.847 706.34"
                  />
                  <path
                    transform="translate(40, 20)"
                    filter="url(#blurFilter)"
                    stroke="#fff"
                    d="M154.847 706.34 L132.745 701.078"
                  />
                  <path
                    transform="translate(40, 20)"
                    filter="url(#blurFilter)"
                    stroke="#fff"
                    d="M154.847 706.34 L149.031 750.189 L118.786 730.895"
                  />
                  <path
                    transform="translate(40, 20)"
                    filter="url(#blurFilter)"
                    stroke="#fff"
                    d="M132.745 701.078 L111.806 684.708"
                  />
                  <path
                    transform="translate(40, 20)"
                    filter="url(#blurFilter)"
                    stroke="#fff"
                    d="M135.806 696.708 L115.847 735.525"
                  />
                  <path
                    transform="translate(40, 20)"
                    filter="url(#blurFilter)"
                    stroke="#fff"
                    d="M83.306 755 L118.786 731.029"
                  />

                  {/*16위치*/}
                  <circle
                    cx="176.5"
                    cy="673.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*17위치*/}
                  <circle
                    cx="154.5"
                    cy="706.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*18위치*/}
                  <circle
                    cx="112.5"
                    cy="685.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*19위치*/}
                  <circle
                    cx="148.5"
                    cy="749.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  {/*20위치*/}
                  <circle
                    cx="83.5"
                    cy="755.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  <circle
                    cx="118.5"
                    cy="731.5"
                    r="3.5"
                    fill="#fff"
                    filter="url(#blurFilter)"
                    transform="translate(40, 20)"
                  />
                  <circle
                    cx="132.5"
                    cy="700.5"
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
                fontWeight="200"
                fill={color}
                textAnchor="middle"
                // textShadow="0px 0px 2px red"
              >
                {item.text}
              </text>
            </motion.g>
          );
        })}

        <defs>
          <filter id="blurFilter" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
          </filter>

          <filter id="glowFilter" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>
    );
  },
);

export default ConstellationSVG;
