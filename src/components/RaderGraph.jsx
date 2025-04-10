import React, { useEffect, useState } from 'react';
import { ResponsiveRadar } from '@nivo/radar';
import styled from 'styled-components';

const RadarGraph = ({ data }) => {
  // 처음엔 모든 값이 0인 데이터
  const initialData = data.map((d) => ({ ...d, 나: 0 }));

  const [animatedData, setAnimatedData] = useState(initialData);

  // 마운트 후 0.2초 뒤 실제 데이터로 전환 (애니메이션 유도)
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAnimatedData(data);
    }, 200);
    return () => clearTimeout(timeout);
  }, [data]);

  // 상위 2개 항목
  const top2 = [...animatedData]
    .sort((a, b) => b.나 - a.나)
    .slice(0, 2)
    .map((d) => d.항목);

  // 텍스트 위치
  const labelPositions = {
    완벽주의자: { x: 195, y: 60 },
    부캐부자: { x: 315, y: 100 },
    카멜레온: { x: 355, y: 200 },
    리액션천재: { x: 320, y: 299 },
    실용주의자: { x: 195, y: 340 },
    은둔시인: { x: 75, y: 299 },
    명품조력자: { x: 29, y: 200 },
    프로헌신러: { x: 70, y: 100 },
  };

  return (
    <RadarWrapper>
      <ChartContainer>
        <svg width="100%" height="100%" viewBox="0 0 390 400">
          {/* 🌈 배경 그리드 영역 (수동 원으로 채우기) */}
          <circle cx="195" cy="200" r="115" fill="#96B4D0" />
          <circle cx="195" cy="200" r="78" fill="#93B0CB" />
          <circle cx="195" cy="200" r="38" fill="#90ACC7" />

          <foreignObject width="100%" height="100%">
            <ResponsiveRadar
              data={animatedData}
              keys={['나']}
              indexBy="항목"
              maxValue="auto"
              margin={{ top: 40, right: 80, bottom: 40, left: 80 }}
              curve="linearClosed"
              borderWidth={0}
              borderColor={{ from: 'color' }}
              gridLevels={3}
              gridShape="circular"
              gridLabelOffset={25}
              enableDots={true}
              dotSize={7}
              dotColor="#eee"
              dotBorderWidth={0}
              dotBorderColor={{ from: 'color' }}
              colors="#ffffff"
              fillOpacity={0.3}
              blendMode="normal"
              motionConfig="molasses" // ← 애니메이션 효과 설정
              isInteractive={false}
              theme={{
                textColor: '#efefef',
                fontSize: 12,
                grid: {
                  line: {
                    stroke: 'rgba(149, 168, 207, 0.47)',
                  },
                },
                axis: {
                  ticks: {
                    text: {
                      fill: '#85A0B9',
                      fontSize: 14,
                      fontWeight: 600,
                      fontFamily: 'Freesentation',
                    },
                  },
                },
              }}
            />
          </foreignObject>

          {/* 상위 2개 텍스트 강조 */}
          {top2.map((item, index) => {
            const pos = labelPositions[item];
            if (!pos) return null;
            return (
              <text
                key={index}
                x={pos.x}
                y={pos.y}
                fill="#ffffff"
                fontSize="14"
                fontWeight="700"
                fontFamily="Freesentation"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ textShadow: '0 0 6px rgba(134, 134, 134, 0.2)' }}
              >
                {item}
              </text>
            );
          })}
        </svg>
      </ChartContainer>
    </RadarWrapper>
  );
};

const RadarWrapper = styled.div`
  width: 100%;
  max-width: 390px;
  height: 400px;
  margin: 0 auto;
  background-color: #97b6d3;
  padding: 20px 0px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ChartContainer = styled.div`
  width: 90%;
  height: 90%;
  font-family: 'Freesentation';
`;

export default RadarGraph;
