import { ResponsivePie } from '@nivo/pie';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { useEffect, useRef, useState } from 'react';

const GaugeGraph = ({
  value,
  max = 100,
  unit = '%',
  onStatusChange,
  animate,
}) => {
  const [gaugeValue, setGaugeValue] = useState(0);
  const animationRef = useRef(null);

  useEffect(() => {
    if (!animate) return;

    const startValue = 0;
    const numericValue = value;
    const duration = 2000;
    const start = performance.now();

    const animateFn = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const newValue = startValue + (numericValue - startValue) * progress;

      setGaugeValue(newValue);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animateFn);
      }
    };

    animationRef.current = requestAnimationFrame(animateFn);

    return () => cancelAnimationFrame(animationRef.current);
  }, [value, animate]);

  const percentage = Math.min(Math.max(gaugeValue / max, 0), 1);

  const getStatusText = (p) => {
    if (p < 0.4) return '낮음';
    if (p < 0.7) return '보통';
    return '높음';
  };

  const statusText = getStatusText(percentage);

  // 상태 변경 시 부모로 전달
  useEffect(() => {
    if (onStatusChange) {
      onStatusChange(statusText);
    }
  }, [statusText, onStatusChange]);

  const data = [
    {
      id: 'filled',
      value: percentage > 0 ? percentage : 0.00001,
      color: '#E1E6EA',
    },
    {
      id: 'empty',
      value: 1 - percentage,
      color: '#ACC1D6',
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
        sortByValue={false}
        margin={{ top: 0, right: 80, bottom: 0, left: 80 }}
        animate={true}
        motionConfig="molasses"
        transitionMode="startAngle"
      />
      <GaugeLabel
        style={{ color: '#858784' }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        {Math.round(percentage * 100)}
        <Unit>{unit}</Unit>
        <StatusText>({statusText})</StatusText>
      </GaugeLabel>
    </ChartWrapper>
  );
};

const ChartWrapper = styled.div`
  position: relative;
  height: 140px;
  width: 100vw;
  max-width: 390px;
`;

const GaugeLabel = styled(motion.div)`
  position: absolute;
  top: 35%;
  left: 44%;
  transform: translate(-50%, -50%);
  font-size: 24px;
  font-weight: bold;
  text-align: center;
`;

const Unit = styled.span`
  font-size: 16px;
  margin-left: 4px;
`;

const StatusText = styled.span`
  display: block;
  font-size: 14px;
  font-weight: normal;
  margin-top: 4px;
  text-align: center;
`;

export default GaugeGraph;
