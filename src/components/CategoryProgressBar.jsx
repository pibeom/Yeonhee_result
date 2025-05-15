import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import ArrowIcon from '../components/ArrowIcon.jsx';

const categoryData = [
  {
    label: '세상만끽',
    priority: 7,
    description: `
      자신이 속한 세상을 경이롭다 여기며, 그 속에 살아가는 것 자체를 기뻐하는 유형입니다.

      세상은 너무나 커다랗고 신기한 곳이기에, 성인이 된 지금도 경험해 보고 싶은 것이 많은 편입니다. 대인관계에서도 세상에는 좋은 사람이 많다고 인식하기에, 주변의 좋은 사람들을 닮아가고자 노력합니다. 사랑과 수용의 경험이 많이 제공될수록 높은 긍정적 사고를 가진 어른으로 성장하게 됩니다.

      심리적 기능 : 긍정성, 신뢰감, 열린 마음
      함정 : 비현실적 이상주의
      `.trim(),
  },
  {
    label: '천방지축',
    priority: 6,
    description: `
      삶이 활기로 가득하고, 규칙에 얽매이기보다는 자유롭게 감각에 따라 선택하는 유형입니다.

      다소 즉흥적이고 엉뚱한 구석이 있습니다. 특히 불안이 낮은 안정적인 환경에서 이러한 기질이 더 잘 나타나게 되는데, 이런 모습이 있는 그대로 받아들여지는 경험을 통해 이해와 용서의 개념을 배우게 됩니다. 특유의 자유분방함으로 어린 시절 크고 작은 문제를 일으키기도 하지만,가족과 친구 관계속에서 스스로를 조절하는 법을 터득하며 성장합니다.

      심리적 기능 : 활력, 낙천주의적, 감각적
      함정 : 탐닉, 충동성
      `.trim(),
  },
  {
    label: '사랑듬뿍',
    priority: 2,
    description: `
      사랑을 주고받으며 관계 맺기를 좋아하는 친화력 높은 유형입니다.

      외향적인 타입이기에, 혼자 있기보다는 사람들과 함께 시간을 보내며 감정을 공유하는 것을 선호합니다. 특히 타인을 통해 나의 존재감을 확인하기 때문에 많은 칭찬과 기대를 받고 싶어 합니다. 어린 시절 자신을 돌봐 준 사람의 양육 태도, 그 사람과의 애착 관계와 상호작용의 정도가 성장에 많은 영향을 줍니다.

      심리적 기능 : 연대감, 높은 사회성
      함정 : 의존,고립
      `.trim(),
  },
  {
    label: '탐험대장',
    priority: 4,
    description: `
      천진난만하고 순진한 매력을 가지고 있으며, 타고난 도전 정신과 상상력으로 문제 상황을 해결해 나가는 유형입니다.
      
      독특한 ‘나다움’을 가지고 자신의 욕구를 실현하는 사람이기에, 삶의 다양한 기회가 제공되고 그 경험을 주도적으로 해볼 수 있는 환경이 중요합니다. 평가받거나 통제당하는 상황을 좋아하지 않기 때문에, 스스로 목표를 설정하고 실현하는 과정에 있어 자신을 돌봐주는 이의 지지와 신뢰가 필요합니다.

      심리적 기능 : 도전정신, 상상력, 주도성
      함정 : 과도한 욕망
      `.trim(),
  },
  {
    label: '감정만땅',
    priority: 3,
    description: `
    감수성이 풍부해 많은 걸 느끼고 표현할 줄 아는 유형입니다.

    어릴 적 유독 잘 울거나 웃고, 자신의 의사를 표현하고 싶을 땐 떼를 쓰는 방법을 선택했을 가능성이 높습니다. 남들보다 조금 더 예민하고 감성적인 스스로가 혼란스러워 고민이 많은 이들에게는 자연스러운 공감을 해줄 수 있는 이와 성장하는 것이 중요합니다.

    심리적 기능 : 감수성, 수용성, 유연성
    함정 : 감정억제, 절제된 감정
    `.trim(),
  },
  {
    label: '안전제일',
    priority: 1,
    description: `
    규칙적이고 예측가능한 범위 내에서 행동하며 안정감을 느끼는 유형입니다.

    안전지향적이며 내향적인 성향으로, 소소하게 혼자 시간을 보내는 것을 좋아하기 때문에 어릴 적 큰 사고를 치는 경우가 적습니다. 충분한 시간을 두고 자기 페이스를 존중받을 때 수행 능력이 높아지기 때문에, 이들을 잘 이해해 주고 기다려줄 수 있는 사람과 함께 성장하는 것이 좋습니다.

    심리적 기능 : 안정, 인내심, 현실성
    함정 : 불안, 강박
    `.trim(),
  },
  {
    label: '지구평화',
    priority: 8,
    description: `
    높은 이타심으로 세상 모든 생명을 존중하는 따뜻한 마음을 가진 유형입니다.

    갈등을 싫어하기 때문에 주변 사람들이 불화 없이 행복하다면 그걸로 만족합니다. 반려동물을 키우거나, 주변의 동식물을 돌보는 것을 좋아합니다. 평화에 위협을 주는 스트레스 상황에 놓일 경우, 과한 책임감에 짓눌려 지나치게 감성적인 대처를 하거나 아예 숨어버리기도 합니다. 불가피한 문제 상황과 마주하고 견뎌낼 수 있는 문제해결 능력을 키우는 것이 중요합니다.

    심리적 기능 : 갈등해결, 이타심, 공감능력
    함정 : 무능감, 자기망각
    `.trim(),
  },
  {
    label: '어른아이',
    priority: 0,
    description: `
    성장 과정에서 생긴 결핍으로 깊은 상처를 지니게 된 유형입니다.

    마음 놓고 아이다울 수 없었던 어린 시절을 지나며 스스로 많은 것을 해결해 내느라 유난히 빨리 철이 들게 됩니다. 해결되지 못한 응어리가 더 이상 내 안에 남아있지 않도록, 어린 나에게 필요했던 사랑과 지지를 보내며 위로 하려는 노력이 필요합니다.

    심리적 기능 : 독립성, 문제해결능력
    함정 : 존재부정
    `.trim(),
  },
];

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4 },
  },
  exit: (direction) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    transition: { duration: 0.4 },
  }),
};

const CategoryProgressBar = ({ scores }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const sortedCategories = [...categoryData]
    .map((cat, idx) => ({ ...cat, score: scores[idx] }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.priority - b.priority;
    });

  const topTwo = sortedCategories.slice(0, 2);

  const paginate = (newPage) => {
    if (newPage === currentPage) return;
    setDirection(newPage > currentPage ? 1 : -1);
    setCurrentPage(newPage);
  };

  return (
    <Container>
      <Bar>
        <BarLabel active={currentPage === 0} position="left">
          1순위
        </BarLabel>
        {topTwo.map((item, index) => (
          <StepWrapper key={item.label}>
            <Square active={index === currentPage} />
            <Label active={index === currentPage}>{item.label}</Label>
          </StepWrapper>
        ))}
        <BarLabel active={currentPage === 1} position="right">
          2순위
        </BarLabel>
      </Bar>

      <Pagination>
        <AnimatePresence initial={false} custom={direction}>
          <MotionDescription
            key={currentPage}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, { offset }) => {
              if (offset.x < -50 && currentPage === 0) paginate(1);
              else if (offset.x > 50 && currentPage === 1) paginate(0);
            }}
            dragElastic={0.2}
          >
            {topTwo[currentPage].description}
          </MotionDescription>
        </AnimatePresence>

        <ButtonWrapper>
          <ArrowIcon
            size={40}
            color="#efefef"
            background="#4B6394"
            true
            alt="Previous"
            disabled={currentPage === 0}
            onClick={() => paginate(0)}
          />
          <ArrowIcon
            size={40}
            color="#efefef"
            background="#4B6394"
            reverse
            alt="Next"
            disabled={currentPage === 1}
            onClick={() => paginate(1)}
          />
        </ButtonWrapper>
      </Pagination>
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  padding: 30px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 180px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 5px;
    width: 130px;
    left: 25px;
    height: 2px;
    background-color: #4b6394;
    z-index: 0;
  }
`;

const StepWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 60px;
  z-index: 1;
`;

const Square = styled.div`
  width: 12px;
  height: 12px;
  background-color: ${({ active }) => (active ? '#efefef' : '#4B6394')};
  transition: background-color 0.3s ease;
`;

const Label = styled.span`
  margin-top: 8px;
  font-size: 16px;
  font-weight: 700;
  color: ${({ active }) => (active ? '#efefef' : '#4B6394')};
  transition: color 0.3s ease;
  text-align: center;
  word-break: keep-all; /* ✅ 단어 단위 줄바꿈 */
  line-height: 1.3;
`;

const Pagination = styled.div`
  margin-top: 30px;
  width: 320px;
  height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  user-select: none;
  overflow: hidden;
`;

const ButtonWrapper = styled.div`
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  justify-content: center;
  gap: 60px;
`;

const MotionDescription = styled(motion.p)`
  width: 325px;
  color: #efefef;
  font-size: 16px;
  font-weight: 300;
  line-height: 1.6;
  text-align: center;
  font-family: Freesentation;
  white-space: pre-line;
  position: absolute;
  left: 0%;
  padding: 0 10px;
  word-break: keep-all;
  transform: translateX(-50%);
`;

const BarLabel = styled.span`
  position: absolute;
  top: -25px;
  ${({ position }) =>
    position === 'left'
      ? 'left: 0; transform: translateX(30%);'
      : 'right: 0; transform: translateX(-40%);'}
  font-size: 16px;
  font-weight: 700;
  color: ${({ active }) => (active ? '#efefef' : '#4B6394')};
  transition: all 0.3s ease;
`;

export default CategoryProgressBar;
