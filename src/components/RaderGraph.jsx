import React, { useEffect, useState, forwardRef } from 'react';
import { ResponsiveRadar } from '@nivo/radar';
import styled from 'styled-components';
import { motion } from 'framer-motion';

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
    .sort((a, b) => b.나 - a.나)
    .slice(0, 2)
    .map((d) => d.항목);

  const labelPositions = {
    완벽주의자: { x: 195, y: 63, anchor: 'middle', baseline: 'auto' },
    부캐부자: { x: 295, y: 94, anchor: 'start', baseline: 'hanging' },
    카멜레온: { x: 335, y: 200, anchor: 'start', baseline: 'middle' },
    리액션천재: { x: 294, y: 305, anchor: 'start', baseline: 'baseline' },
    실용주의자: { x: 195, y: 345, anchor: 'middle', baseline: 'baseline' },
    은둔시인: { x: 95, y: 304, anchor: 'end', baseline: 'baseline' },
    명품조력자: { x: 55, y: 200, anchor: 'end', baseline: 'middle' },
    프로헌신러: { x: 96, y: 94, anchor: 'end', baseline: 'hanging' },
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
        <svg width="100%" height="100%" viewBox="0 0 390 400">
          <circle cx="195" cy="200" r="115" fill="#96B4D0" />
          <circle cx="195" cy="200" r="86" fill="#93B0CB" />
          <circle cx="195" cy="200" r="58" fill="#90ACC7" />
          <circle cx="195" cy="200" r="29" fill="#8BA6C0" />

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
              gridLevels={4}
              gridShape="circular"
              gridLabelOffset={25}
              enableDots={false}
              colors="#efefef"
              fillOpacity={0.4}
              isInteractive={false}
              motionConfig="molasses"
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
                  transition={{ duration: 0.5 }}
                  fill="#efefef"
                  fontSize="14"
                  fontWeight="600"
                  fontFamily="Freesentation"
                  textAnchor={pos.anchor}
                  dominantBaseline={pos.baseline}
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
  padding: 20px 0;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ChartContainer = styled.div`
  width: 90%;
  height: 90%;
  font-family: 'Freesentation';
`;

const Desc = styled.p`
  font-family: 'Freesentation';
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
  color: #efefef;
  margin: 20px 0px 90px 0px;
  white-space: pre-line;
  text-align: center;
`;

export default RadarGraph;
