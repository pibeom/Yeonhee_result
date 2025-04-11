import { React, useState } from 'react';
import styled from 'styled-components';
import GaugeGraph from '../components/GaugeGraph.jsx';

const EgoCard = ({ name, level, description, interpretation }) => {
  const [status, setStatus] = useState('');
  return (
    <Card>
      <Title>{name} 님의 자아강도</Title>
      <Description>
        {description ||
          '삶의 다양한 문제들을 의연하게 해결해 나가고 싶지만,\n 현실적인 문제에 부딪혀 타협하거나 양보하게 되는\n 상황을 자주 마주하고 있네요.'}
      </Description>
      <ChartWrapper>
        <GaugeGraph
          value={50}
          unit="%"
          level={status}
          onStatusChange={setStatus}
        />
      </ChartWrapper>
      <Interpretation>
        {interpretation ||
          '나도 모르게 찾아오는 불안이나 부정적인 생각에 새로\n운 것을 시도하기보다는 안전한 선택을 통해 스스로를\n 지켜내고 있을 거예요.'}
      </Interpretation>
    </Card>
  );
};

const Card = styled.div`
  width: 100%;
  max-width: 356px;
  height: 540px;
  background-color: #8fadca;
  color: white;
  text-align: center;
  // margin-bottom: 300px;
`;

const Title = styled.h2`
  font-family: Freesentation;
  font-size: 18px;
  font-weight: bold;
  padding: 15px 0px;
  background-color: #88a4c0;
`;

const Description = styled.p`
  font-family: Freesentation;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0%;
  line-height: 1.4;
  color: #f3f6f9;
  white-space: pre-line;
  margin: 50px 0 20px 0;
`;

const ChartWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 24px;
`;

const Interpretation = styled.p`
  font-family: Freesentation;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0%;
  line-height: 1.4;
  color: #f3f6f9;
  white-space: pre-line;
`;

export default EgoCard;
