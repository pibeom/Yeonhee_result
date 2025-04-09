import React from 'react';
import { ResponsiveRadar } from '@nivo/radar';
import styled from 'styled-components';

const RadarGraph = ({ data }) => {
  // 점수 기준 상위 2개 항목
  const top2 = [...data]
    .sort((a, b) => b.나 - a.나)
    .slice(0, 2)
    .map((d) => d.항목);

  // 항목 텍스트 좌표 (수동 위치 설정)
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
          <foreignObject width="100%" height="100%">
            <ResponsiveRadar
              data={data} // ✅ 나: 점수 값만 포함
              keys={['나']}
              indexBy="항목"
              maxValue="auto"
              margin={{ top: 40, right: 80, bottom: 40, left: 80 }}
              curve="linearClosed"
              borderWidth={0}
              borderColor={{ from: 'color' }}
              gridLevels={4}
              gridShape="circular"
              gridLabelOffset={25}
              enableDots={true}
              dotSize={7}
              dotColor="#eee"
              dotBorderWidth={2}
              dotBorderColor={{ from: 'color' }}
              colors="#efefef"
              fillOpacity={0.3}
              blendMode="normal"
              motionConfig="molasses"
              isInteractive={false}
              theme={{
                textColor: '#efefef',
                fontSize: 12,
                grid: {
                  line: {
                    stroke: '#cccccc33',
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
                fontWeight="800"
                fontFamily="Freesentation"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ textShadow: '0 0 6px rgba(255,255,255,0.5)' }}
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
