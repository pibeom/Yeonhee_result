import React, { useEffect, useState, forwardRef } from 'react';
import { ResponsiveRadar } from '@nivo/radar';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const categoryData = [
  { label: '완벽주의자', priority: 8 },
  { label: '부캐부자', priority: 1 },
  { label: '카멜레온', priority: 2 },
  { label: '리액션천재', priority: 4 },
  { label: '실용주의자', priority: 7 },
  { label: '은둔시인', priority: 0 },
  { label: '명품조력자', priority: 6 },
  { label: '프로헌신러', priority: 3 },
];

const RadarGraph = forwardRef(({ data, inView }, ref) => {
  const initialData = data.map((d) => ({ ...d, 나: 0 }));
  const [animatedData, setAnimatedData] = useState(initialData);
  const [showLabels, setShowLabels] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  

  useEffect(() => {
    if (inView && !hasAnimated) {
      setAnimatedData(data);
      setTimeout(() => setShowLabels(true), 1800);
      setHasAnimated(true);
    }
  }, [inView, data, hasAnimated]);

  
  const top2 = [...animatedData]
  .map((d) => ({
    ...d,
    priority: categoryData.find((cat) => cat.label === d.항목)?.priority ?? 99,
  }))
  .sort((a, b) => {
    if (b.나 !== a.나) return b.나 - a.나;
    return a.priority - b.priority;
  })
  .slice(0, 2)
  .map((d) => d.항목);

  const labelPositions = {
    완벽주의자: { x: 195, y: 68 },
    부캐부자: { x: 313, y: 106 },
    카멜레온: { x: 354, y: 200 },
    리액션천재: { x: 319, y: 296 },
    실용주의자: { x: 195, y: 336 },
    은둔시인: { x: 76, y: 296 },
    명품조력자: { x: 32, y: 200 },
    프로헌신러: { x: 71, y: 107 },
  };

  return (
    <RadarWrapper ref={ref} inView={inView}>
      <Desc>
        {`자신만의 신념으로 지켜낸 가치와 함께 자라난 당신의 
          어른 유형을 알아봅니다. 나를 움직이는 주요한 에너지
          와 스트레스 상황에서 마주하게 되는 함정, 그리고
          성장 전략을 살펴보세요.`.trim()}
      </Desc>
      <ChartContainer>
        {/* 배경 원은 별도 SVG로 표현 */}
        <svg
          width="93%"
          height="93%"
          viewBox="0 0 390 400"
          style={{ position: 'absolute', top: 12, left: 12, zIndex: 0 }}
        >
          <circle cx="195" cy="200" r="115" fill="#96B4D0" />
          <circle cx="195" cy="200" r="86" fill="#93B0CB" />
          <circle cx="195" cy="200" r="58" fill="#90ACC7" />
          <circle cx="195" cy="200" r="29" fill="#8BA6C0" />
        </svg>

        {/* Radar Chart */}
        <RadarChartWrapper>
          <ResponsiveRadar
            data={animatedData}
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
            enableDots={false}
            dotSize={7}
            dotColor="#c4dce3"
            dotBorderWidth={0}
            dotBorderColor={{ from: 'color' }}
            colors="#efefef"
            fillOpacity={0.4}
            blendMode="normal"
            motionConfig="molasses"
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
        </RadarChartWrapper>

        {/* 라벨 강조 */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 390 400"
          style={{ position: 'absolute', top: 0, left: 0, zIndex: 2 }}
        >
          {showLabels &&
            top2.map((item, index) => {
              const pos = labelPositions[item];
              if (!pos) return null;
              return (
                <motion.text
                  key={index}
                  x={pos.x}
                  y={pos.y}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  fill="#efefef"
                  fontSize="15"
                  fontWeight="600"
                  fontFamily="Freesentation"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{ textShadow: '0 0 6px rgba(134, 134, 134, 0.2)' }}
                >
                  {item}
                </motion.text>
              );
            })}
        </svg>
      </ChartContainer>
    </RadarWrapper>
  );
});

const RadarWrapper = styled.div`
  width: 100%;
  max-width: 390px;
  margin: 0 auto;
  padding: 20px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ChartContainer = styled.div`
  position: relative;
  width: 351px;
  height: 360px;
  font-family: 'Freesentation';
`;

const RadarChartWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 1;
`;

const Desc = styled.p`
  font-family: Freesentation;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0%;
  line-height: 28px;
  color: #efefef;
  margin: 20px 0px 90px 0px;
  white-space: pre-line;
  text-align: center;
`;

export default RadarGraph;
