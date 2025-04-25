import React, { useState, forwardRef } from 'react';
import styled from 'styled-components';
import DualScoreBar from './DualScoreBar';
import { motion, AnimatePresence } from 'framer-motion';
import ArrowIcon from '../components/ArrowIcon.jsx';

const scoreData = [
  {
    leftLabel: '존중',
    rightLabel: '성장',
    title: '존중과 성장',
    description: `'있는 그대로의 나를 받아들이며 '존중'하기.
                  '성장'을 위해 객관적이고 엄격한 눈으로 나를 바라보기.
                  위 두 가지 신념 사이에서 우리는 항상 고민합니다.  

                  자신을 지나치게 존중하다 보면 현실과 타협하고 안주하
                  게 됩니다. 반면, 자신의 욕구를 억누르며 성장만을 좇는
                  태도는 번아웃의 지름길이자, 한계에 부딪혔을 때 큰 좌절
                  감을 느끼게 합니다. 존중과 성장의 균형점을 잘 찾는다면
                  나에게 맞는 방식으로 건강하게 성장하는 사람이 될 수 
                  있습니다.`.trim(),
  },
  {
    leftLabel: '유연함',
    rightLabel: '절대성',
    title: '유연함과 절대성',
    description: `우리는 '절대적으로 지켜야 하는 가치'와 '유연한 사고'
                  사이에서 갈등하곤 합니다. 
                  법과 상식, 규칙 등 우리 사회를 이루는 절대적인 가치는
                  개인이 노력한 만큼의 정당한 결과를 가져다주며, 옳고 그
                  름을 판단하는 기준이 됩니다. 그러나 정해진 규칙대로만
                  살 수 없는 순간이 찾아오기 마련입니다. 때론 고정관념에
                  서 벗어나 새로운 기준과 가치관을 만들어낼 수 있는 유연
                  한 사고가 필요하기도 합니다. 

                  절대성이 지나치게 높은 경우, 새로운 변화를 받아들이고
                  적응하는데 어려움을 겪을 수 있습니다. 반면, 유연성이 
                  지나치게 높은 경우, 중심이 잡히지 않아 내면에 혼란이 
                  찾아올 수 있습니다.`,
  },
  {
    leftLabel: '인내',
    rightLabel: '의사표현',
    title: '인내와 의사표현',
    description: `우리는 '참아야 하는 순간'과 '자신을 표현해야 하는 
                  상황'을 분별하기 위해 노력합니다. 
                  마음 내키는 대로만 살 수 없는 세상 속 어려운 상황을 
                  견디며, 자신의 감정을 다스릴 수 있게 하는 '인내'는 꼭 
                  필요한 덕목 중 하나입니다. 그러나 스스로를 지나치게 
                  통제하다 보면 자신에 대한 존중과 개성을 잃어버리는 
                  경우가 생길 수 있습니다. 

                  따라서 적절한 수준의 의사표현은 개인의 성장과 사회생
                  활에 필요한 부분입니다. 자기표현이 낮은 경우, 자신의 
                  생각을 타인과 공유하고 발전시키는 데에 어려움이 있을
                  수 있습니다. 반대로 높은 경우, 감정적인 모습을 보이기
                  쉬워 타인과 어울리기 어려운 상황이 생길 수 있습니다.`,
  },
  {
    leftLabel: '독립성',
    rightLabel: '관계성',
    title: '독립성과 관계성',
    description: `우리는 결국 '혼자'일까요? 아니면 타인과 함께 살아갈 수
                  밖에 없는 '의존적 존재'일까요? 
                  사람은 누구나 자신의 인생을 독립적으로 개척하며 특별
                  한 존재가 되고자 하는 욕구를 가지고 있습니다. 독립성이
                  지나치게 높은 경우 사회에서 고립될 수 있으며, 너무 낮은
                  경우에는 자기만의 개성을 상실할 수도 있습니다. 

                  그러나 사람은 혼자서는 살 수 없는 존재이기에, 사회의 
                  일원으로 주어진 역할에 순응하며 타인을 이해하고자
                  하는 관계 욕구 또한 가지고 있습니다. 관계성이 지나치게
                  높은 경우, 자신의 욕구를 알아차리기 힘들 수 있습니다.
                  반대로 너무 낮을 경우, 타인과 협력적 관계를 형성하는데
                  어려움을 겪을 수도 있습니다.`,
  },
];

const swipeConfidenceThreshold = 100; // 스와이프 감도
const swipePower = (offset, velocity) => Math.abs(offset) * velocity;

const ScorePager = forwardRef(({ scores, inView }, ref) => {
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
    <Container ref={ref} inView={inView}>
      <DualScoreBar
        key={`scorebar-${page}`}
        leftValue={(left / 12) * 100}
        rightValue={(right / 12) * 100}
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
});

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
