import React, { useEffect, useState } from 'react';
import { ResponsivePie } from '@nivo/pie';
import styled from 'styled-components';

const PipeGraph = ({ data: inputData }) => {
  const [chartData, setChartData] = useState([]);
  const [isFirstRender, setIsFirstRender] = useState(true);

  useEffect(() => {
    setChartData([]);
    setIsFirstRender(true);

    const timeout = setTimeout(() => {
      const freshData = inputData.map((d) => ({
        ...d,
        color: 'rgba(255,255,255,0.1)',
      }));
      setChartData(freshData);
      setIsFirstRender(false);
    }, 200);

    return () => clearTimeout(timeout);
  }, [inputData]);

  return (
    <ChartWrapper>
      <ChartTitle>성장자원</ChartTitle>
      <ChartDesc>
        {'지금의 나를 만들어 준 자원은 어떤 비율로\n구성되어 있을까요?'}
      </ChartDesc>

      <ChartCanvas>
        <OuterCircleGlow />
        <ResponsiveWrapper>
          <ResponsivePie
            data={
              chartData.length > 0
                ? chartData
                : [{ id: '', value: 1, color: 'transparent' }]
            }
            startAngle={0}
            endAngle={360}
            innerRadius={0}
            padAngle={0}
            cornerRadius={2}
            isAnimated={!isFirstRender}
            motionConfig="molasses"
            transitionMode="startAngle"
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            activeOuterRadiusOffset={0}
            colors={{ datum: 'data.color' }}
            borderWidth={1}
            borderColor="rgba(255, 255, 255, 0.5)"
            enableArcLinkLabels={false}
            arcLabel="id"
            arcLabelsSkipAngle={10}
            arcLabelsTextColor="#efefef"
            isInteractive={false}
            theme={{
              labels: {
                text: {
                  fontSize: 14,
                  fill: '#efefef',
                  fontWeight: 500,
                },
              },
            }}
            legends={[]}
          />
        </ResponsiveWrapper>
      </ChartCanvas>
    </ChartWrapper>
  );
};

const ChartWrapper = styled.div`
  width: 100%;
  max-width: 390px;
  background-color: #1b3052;
  padding: 20px 0px;
`;

const ChartTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 30px;
  text-align: center;
  color: #efefef;
`;

const ChartDesc = styled.h3`
  font-family: 'Freesentation';
  font-size: 18px;
  font-weight: 400;
  text-align: center;
  color: #efefef;
  white-space: pre-line;
  line-height: 28px;
  margin-bottom: 30px;
`;

const ChartCanvas = styled.div`
  position: relative;
  width: 100%;
  max-width: 300px;
  height: 300px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ResponsiveWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`;

const OuterCircleGlow = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  outline: 3px solid rgba(255, 255, 255, 0.8); /* ✅ 사이즈 영향 없는 테두리 */
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.8); /* ✅ glow 효과 */
  pointer-events: none;
  z-index: 1;
`;

export default PipeGraph;
