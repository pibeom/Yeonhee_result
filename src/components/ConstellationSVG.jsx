import React from 'react';

const positions = {
  1: [146, 0], // 1
  2: [130, 78], // 2
  3: [0, 19], // 3
  4: [74, 110], // 4
  5: [172, 154], // 5
  6: [195, 201], // 6
  7: [154, 245], // 7
  8: [87, 295], // 8
  9: [21, 315], // 9
  10: [35, 380], //10
  11: [116, 369], //11
  12: [160, 527], //12
  13: [129, 570], //13
  14: [47, 478], //14
  15: [67, 580], //15
  16: [160, 657], //16
  17: [152, 720], //17
  18: [90, 667], //18
  19: [134, 767], //19
  20: [58, 738], //20
};

const groupColors = {
  A: '#fff27a',
  B: '#90ee90',
  C: '#ffabe5',
  D: '#86efff',
};

const sampleText = [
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
const ConstellationSVG = ({ data = sampleText }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="300"
      height="800"
      fill="none"
    >
      <path
        transform-origin="center"
        transform="translate(40, 20)"
        filter="url(#blurFilter)"
        stroke="#fff"
        d="M97.265 55.172 54.225 31.2 17 35.294l73.286 56.71 13.377-15.2-6.398-21.632Zm0 0 32.572-10.524m0 0L162.99 16m-33.153 28.648 5.234 18.124M188 170.933v43.849l-18.612 15.785m-65.725 80.682-66.306 19.294 13.96 32.74 62.816-23.971 8.143 15.786m-38.97 208.721-23.265-28.063 3.49-41.511 33.734 38.003 47.694 19.878 20.357-8.77m11.051 130.377-8.143 23.971-13.377 8.77m0 0-22.102-5.262m22.102 5.262-5.816 43.849-30.245-19.294m13.959-29.817-20.939-16.37m20.939 16.37-13.959 29.817M83.306 755l35.48-23.971"
      />
      <g
        filter="url(#y)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*1위치*/}
        <circle
          cx="162.5"
          cy="16.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#x)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*2위치*/}
        <circle
          cx="135.5"
          cy="61.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#a)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*3위치*/}
        <circle
          cx="16.5"
          cy="35.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#b)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        <circle
          cx="97.5"
          cy="54.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#c)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*4위치*/}
        <circle
          cx="90.5"
          cy="91.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#d)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*5위치*/}
        <circle
          cx="188.5"
          cy="170.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#e)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*6위치*/}
        <circle
          cx="188.5"
          cy="214.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#f)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*7위치*/}
        <circle
          cx="170.5"
          cy="229.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#g)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*8위치*/}
        <circle
          cx="103.5"
          cy="311.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#h)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*9위치*/}
        <circle
          cx="37.5"
          cy="331.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#i)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*10위치*/}
        <circle
          cx="51.5"
          cy="362.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#j)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        <circle
          cx="113.5"
          cy="339.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#k)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*11위치*/}
        <circle
          cx="122.5"
          cy="355.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#o)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*12위치*/}
        <circle
          cx="165.5"
          cy="543.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#n)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*13위치*/}
        <circle
          cx="145.5"
          cy="552.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#l)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*14위치*/}
        <circle
          cx="63.5"
          cy="494.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#m)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*15위치*/}
        <circle
          cx="83.5"
          cy="563.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#p)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*16위치*/}
        <circle
          cx="176.5"
          cy="673.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#q)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*17위치*/}
        <circle
          cx="154.5"
          cy="706.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#r)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*18위치*/}
        <circle
          cx="112.5"
          cy="685.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#u)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*19위치*/}
        <circle
          cx="148.5"
          cy="749.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#s)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        {/*20위치*/}
        <circle
          cx="83.5"
          cy="755.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#t)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        <circle
          cx="118.5"
          cy="731.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#v)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        <circle
          cx="132.5"
          cy="700.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <g
        filter="url(#w)"
        transform-origin="center"
        transform="translate(40, 20)"
      >
        <circle
          cx="130"
          cy="44.5"
          r="3.5"
          fill="#fff"
          filter="url(#blurFilter)"
        />
      </g>
      <defs>
        <filter id="blurFilter" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
        </filter>
      </defs>
      {/* 텍스트 라벨 */}
      {data.slice(0, 20).map(({ text, group }, index) => {
        const id = index + 1;
        const [x, y] = positions[id] || [0, 0]; // 위치 없을 때 fallback
        return (
          <g key={id}>
            <text
              x={x + 56}
              y={y + 24}
              fontSize="13"
              fontWeight="100"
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
