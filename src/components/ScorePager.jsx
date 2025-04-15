import React, { useState } from 'react';
import styled from 'styled-components';
import DualScoreBar from './DualScoreBar';
import { motion, AnimatePresence } from 'framer-motion';
import ArrowIcon from '../components/ArrowIcon.jsx';

const scoreData = [
  {
    leftLabel: '존중',
    rightLabel: '성장',
    title: '존중과 성장',
    description: `'있는 그대로의 나를 받아들이고 존중하는 것'과 '자신의
                  성장을 위해 객관적이고 열려진 시선으로 바라보는 것',
                  두 가지 신념 사이에서 우리는 항상 고민합니다.

                  자신을 지나치게 존중하다 보면 현실과 타협하고 안주하
                  게 됩니다. 반면, 자신의 욕구를 억누르며 지나치게 성장만
                  을 좇는 태도는 결국 한계와 부딪혔을 때 넘어설 힘이 부족
                  해 좌절하게 되는 결과를 낳게 됩니다.`.trim(),
  },
  {
    leftLabel: '유연함',
    rightLabel: '절대성',
    title: '유연함과 절대성',
    description: `세상에는 수많은 법과 상식, 크고 작은 기준들이 있습니다.
                  공정, 평등, 준법의식과 같은 절대적 가치는 열심히 살아온
                  내게 정당한 결과를 가져다주며, 옳고 그름을 알려주는 
                  이정표가 되어줍니다.

                  그러나 살다 보면 저마다의 이유로 정해진 규칙대로만 
                  살 수 없는 순간도 찾아오게 됩니다. 우리는 유연한 사고를 
                  통해 세상의 절대적 기준이 아닌 나에게 맞는 기준을 설정
                  하고, 한계를 인정하며 행복을 느끼기도 합니다.`,
  },
  {
    leftLabel: '인내심',
    rightLabel: '한계',
    title: '인내심과 한계',
    description: `우리는 참아야 하는 순간과 참지 않아도 되는 순간을 분별
                  하기 위해 노력합니다. 누구든 마음 내키는 대로만 살 수
                  없는 세상에 인내는 꼭 필요한 덕목 중 하나입니다. 어려운
                  상황을 견뎌내는 인내를 통해 우리는 감정을 다스리고, 
                  문제 상황을 극복해 내기도 합니다. 
                  그러나 내가 원하지 않는 상황 속에서 인내심을 과도하게
                  발휘한다면 나 자신을 잃어버리게 될지도 모릅니다. 
                  그럴 때에는 나를 지키기 위한 한계점을 정해두는 것이 
                  필요합니다. 
                  단, 한계점이 지나치게 높을 경우 자신의 생각을 타인과 
                  공유하고 발전시키는 데에 어려움이 있을 수 있습니다. 
                  반대로 낮을 경우, 감정적인 모습을 보이기 쉬워져 타인과
                  어울리기 어려운 상황이 생길 수 있습니다.`,
  },
  {
    leftLabel: '현실성',
    rightLabel: '초월성',
    title: '현실성과 초월성',
    description: `우리는 결국 혼자일까요? 
                  아니면 타인과 함께 살아갈 수밖에 없는 의존적 존재일까
                  요? 차가운 현실 속 사람들은 각자의 삶을 지키기 위해
                  고군분투합니다. 세상은 각자의 인생만을 책임지는 독립
                  적이고 개별적인 존재들로 이루어져 있다는 생각은 지금
                  여기 있는 나를 중심으로 세상을 인식하게 합니다. 

                  반면, 초월적인 존재는 우리가 서로를 이해하며 지지하게
                  되는 연대의 기회를 제공하기도 합니다. 인간이 통제할 수
                  없는 부분에 대해 일종의 믿음을 갖거나 꿈을 꾸게
                  되기도 합니다.`,
  },
];

const swipeConfidenceThreshold = 100; // 스와이프 감도
const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

const ScorePager = ({ scores }) => {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(0); // -1: left, 1: right
  const totalPages = scoreData.length;

  const paginate = (newDirection) => {
    const nextPage = page + newDirection;
    if (nextPage >= 0 && nextPage < totalPages) {
      setPage(nextPage);
      setDirection(newDirection);
    }
  };

  const { leftLabel, rightLabel, title, description } = scoreData[page];
  const { left, right } = scores[page] || {};

  return (
    <Container>
      <DualScoreBar
        leftValue={left}
        rightValue={right}
        leftLabel={leftLabel}
        rightLabel={rightLabel}
      />
      <Wrapper>
        <AnimatePresence initial={false} custom={direction}>
          <MotionWrapper
            key={page}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) {
                paginate(1); // 오른쪽으로 넘김
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1); // 왼쪽으로 넘김
              }
            }}
          >
            <Title>{title}</Title>
            <Description>{description}</Description>
          </MotionWrapper>
        </AnimatePresence>
      </Wrapper>
      <PaginationControls>
        <ArrowIcon
          size={40}
          color="#efefef"
          background="#97B6D3"
          alt="Previous"
          disabled={page === 0}
          onClick={() => paginate(-1)}
        />
        <span>
          {page + 1} / {totalPages}
        </span>
        <ArrowIcon
          size={40}
          color="#efefef"
          background="#97B6D3"
          reverse
          alt="Next"
          disabled={page === totalPages - 1}
          onClick={() => paginate(1)}
        />
      </PaginationControls>
    </Container>
  );
};

// 애니메이션 variants
const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
  }),
};

// Styled components
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;
const Wrapper = styled.div`
  position: relative;
  height: 400px;
  width: 380px;
  overflow: hidden;
`;

const MotionWrapper = styled(motion.div)`
  position: absolute;
  width: 100%;
  top: 0;
  left: 0;

  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  font-family: Freesentation;
  font-size: 20px;
  font-weight: 600;
  color: #efefef;
  margin-top: 0;
  text-align: center;
`;

const Description = styled.p`
  font-family: Freesentation;
  font-size: 16px;
  font-weight: 400;
  color: #efefef;
  white-space: pre-line;
  line-height: 1.6;
  padding: 0 20px;
  margin-top: 20px;
  text-align: center;
`;

const PaginationControls = styled.div`
  margin-top: 30px;
  display: flex;
  gap: 20px;
  align-items: center;

  span {
    font-family: Freesentation;
    color: #efefef;
    font-size: 16px;
  }
`;

export default ScorePager;
