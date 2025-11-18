import React, { forwardRef } from 'react';
import styled from 'styled-components';
import GaugeGraph from './GaugeGraph';

const EgoRCard = forwardRef(
  ({ name, score, cardTitle, descriptions, interpretations, inView }, ref) => {
    // 상태별 구분 함수
    const getStatus = (score) => {
      if (score <= 3) return '낮음';
      if (score <= 7) return '보통';
      return '높음';
    };

    const status = getStatus(score);
    const percentage = Math.round((score / 10) * 100);

    // 상태에 맞는 설명과 해석을 가져오는 함수
    const descriptionText = descriptions[status] || ''; // '낮음', '보통', '높음'에 맞는 설명을 가져옴
    const interpretationText = interpretations[status] || ''; // '낮음', '보통', '높음'에 맞는 해석을 가져옴

    // 문자열로 변환하는 함수 문자열만 들어가도록
    const createMarkup = (text) => {
      if (typeof text !== 'string') {
        console.error('Expected a string, but received:', text);
        return { __html: '' }; // 객체가 아닌 문자열 반환
      }
      return { __html: text.replace(/\n/g, '<br />') }; // \n을 <br />로 변환
    };

    return (
      <Card ref={ref}>
        <Title>
          {name} 님의 {cardTitle}
        </Title>

        {/* 상태에 맞는 설명 출력 */}
        <Description dangerouslySetInnerHTML={createMarkup(descriptionText)} />

        <ChartWrapper>
          <GaugeGraph
            value={percentage}
            unit="%"
            level={status}
            animate={inView}
          />
        </ChartWrapper>

        {/* 상태에 맞는 해석 출력 */}
        <Interpretation
          dangerouslySetInnerHTML={createMarkup(interpretationText)}
        />
      </Card>
    );
  },
);

export default EgoRCard;

const Card = styled.div`
  width: 95vw;
  max-width: 356px;
  color: #efefef;
  min-height: 550px;
  background-color: #8fadca;
  text-align: center;
`;

const Title = styled.h2`
  color: #efefef;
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
  line-height: 1.4;
  color: #efefef;
  margin: 50px 0 20px 0;
  padding: 0 10px;
  line-height: 27px;
  word-break: keep-all;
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
  line-height: 1.4;
  color: #efefef;
  padding: 0 10px;
  line-height: 27px;
  word-break: keep-all;
`;
