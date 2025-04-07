import { ResponsivePie } from '@nivo/pie';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import React from 'react';

// 색상 계산 함수
const getColorByPercentage = (p) => {
  if (p < 0.4) return '#ef4444'; // 빨강
  if (p < 0.7) return '#f59e0b'; // 주황
  return '#10b981'; // 초록
};

const NivoSemiGauge = ({ value, max = 100, unit = '%' }) => {
  const percentage = Math.min(Math.max(value / max, 0), 1);
  const color = getColorByPercentage(percentage);

  const data = [
    {
      id: 'filled',
      value: percentage > 0 ? percentage : 0.00001, // 0 방지
      color,
    },
    {
      id: 'empty',
      value: 1 - percentage,
      color: '#e5e7eb',
    },
  ];

  return (
    <ChartWrapper>
      <ResponsivePie
        data={data}
        startAngle={-90}
        endAngle={90}
        innerRadius={0}
        padAngle={0}
        cornerRadius={0}
        enableArcLabels={false}
        enableArcLinkLabels={false}
        isInteractive={false}
        colors={{ datum: 'data.color' }}
        borderWidth={0}
        sortByValue={true}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
      />
      <GaugeLabel
        style={{ color }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {Math.round(percentage * 100)}
        <Unit>{unit}</Unit>
      </GaugeLabel>
    </ChartWrapper>
  );
};

// 🎨 스타일 정의
const ChartWrapper = styled.div`
  position: relative;
  height: 220px;
  width: 100vh;
`;

const GaugeLabel = styled(motion.div)`
  position: absolute;
  top: 55%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 24px;
  font-weight: bold;
  text-align: center;
`;

const Unit = styled.span`
  font-size: 16px;
  margin-left: 4px;
`;

export default NivoSemiGauge;
