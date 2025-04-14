import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import ArrowIcon from '../components/ArrowIcon.jsx';

const categoryData = [
  {
    label: '완벽주의자',
    priority: 8,
    description: `
      매사에 완벽하고자 열심히 살며 이상적인 가치를 추구
      합니다. 자신이 맡은 분야에서 좋은 평가를 받기 위해
      노력하며, 주변 사람들에게 ‘완벽한 사람’ 혹은 ‘노력하
      는 사람’이라는 평가를 받습니다.

      늘 자신이 더 훌륭하기를 바라며, 인내심과 의지력이
      강해 주변 이들의 신뢰를 얻고 그룹의 중심이 되는 역할
      을 자주 맡게 됩니다. 이러한 자신의 모습이 삶의 보람
      이며 원동력이기도 하지만, 내면 깊은 곳에는 높은 
      기대에 응해야 한다는 부담과 책임을 느끼고 있을지도 
      모릅니다. 쉬지 않고 달려온 자신에게 칭찬을 건네 보
      세요. 자신을 아끼고 인정할 줄 아는 태도는 다친 마음
      도 금방 회복해 낼 수 있는 힘이 되어줄 거예요.

      심리적 기능 : 합리성,책임감,인내심
      함정 : 통제, 독선
      `.trim(),
  },
  {
    label: '부캐부자',
    priority: 1,
    description: `
      다재다능함을 숨기기 어려워 프로 N잡러가 되거나 
      여러 부캐를 가지게 된 사람입니다. 상황에 따라 필요
      한 역할을 해내며 주변의 기대에 맞추는 삶이 익숙해
      졌을지도 모릅니다.


      다양한 상황에 맞는 부캐를 만들어내고 발전시키느라
      정작 ‘진짜 내가 원하는 것이 무엇인지’를 잊어버린
      기분이 들 때도 있을 겁니다. 내가 가진 것들이 정말 내
      것인지 의문이 든다면, 잠시 가면을 벗어두고 본캐로
      돌아가는 시간을 가져보세요. 진짜 나에게도 성장할 
      기회가 필요할 테니까요.

      심리적 기능 : 효능감, 자기개발, 다재다능
      함정 : 자기소외, 이중성
      `.trim(),
  },
  {
    label: '카멜레온',
    priority: 2,
    description: `
      언제나 상황에 맞는 자신의 역할을 잘 찾아내는 ‘필요
      한 사람’이 되고 싶은 마음이 큽니다. 눈치가 빠른 편이
      라 자신에게 요구되는 부분을 잘 수행하며 뛰어난 
      적응력을 보여주는 것이 큰 장점입니다.


      그러나 계속해서 상황에 맞춰 자신의 모습을 바꾸다 
      보면, 진정성 있는 관계를 맺는 데 한계를 느끼게 될지
      도 모릅니다. 있는 그대로의 나로, 긴장감 없이 편안하
      게 마주할 수 있는 대상 혹은 장소를 찾는다면 삶의 
      피로도를 낮출 수 있습니다. 모든 색을 담아낼 수 있는
      흰 도화지 같은 당신의 담백하고 여유로운 진짜 매력을
      보여주세요.

      심리적 기능 : 유연성, 판단력, 순발력
      함정 : 대인관계 불신, 인정욕구
      `.trim(),
  },
  {
    label: '리액션천재',
    priority: 4,
    description: `
      즐거운 에너지로 가득한 외향적인 사람입니다. 사람들
      은 언제나 분위기 메이커인 당신과 함께 있는 것을 좋아
      합니다. 모두에게 사랑받고 있다 느껴지는 환경에서는
      다소 과해질 때도 있지만 타인의 감정을 잘 읽어내 
      분위기를 밝게 만드는 것이 당신의 큰 매력입니다.
      
      
      다만 타인을 행복하게 할 때에만 자신을 가치있다고 
      여기지는 않나요? 사람들의 관심과 멀어지거나 자신을
      증명할 수 없는 상황에서 우울감을 느낀다면, 나의 
      존재 자체만으로도 충분하다는 사실을 떠올려보세요.
      누군가 활짝 웃는 것보다 나의 온전한 행복이 
      중요하니까요.

      심리적 기능 :  긍정성, 정열적, 친화력
      함정 : 탐닉, 회피
      `.trim(),
  },
  {
    label: '실용주의자',
    priority: 7,
    description: `
    현실적인 보상에 민감한 사람입니다. 분명한 목표와 
    성과가 있다면 곧바로 몰입하고 추진하는 능력을 가지
    고 있습니다. 자신이 가진 자원을 효율적으로 활용하는
    것을 선호하기에, 불필요한 인간관계나 내적 갈등에 
    사로잡히는 것을 싫어합니다.


    무의식적으로 쓸모에 따라 판단을 내리기 때문에 
    결단력 있어 보이지만 관계를 가볍게 여기거나 스스로
    를 소홀히 대하기도 합니다. 
    혹시 다루기 어려운 감정이 들어올 틈을 주지 않으려 현
    실에만 집중하고 있지는 않나요? 누구든 예상치 못한
    기쁨이 들어올 작은 공간이 필요합니다. 스스로에게 
    작은 여유를 허락해 보세요.

    심리적 기능 :  효율성, 결단력, 성공지향
    함정 : 결핍감, 물질만능주의
    `.trim(),
  },
  {
    label: '은둔시인',
    priority: 0,
    description: `
    혼자 조용히 일하거나 쉬는 것을 선호합니다. 
    매사에 지나치게 무리하지 않고 주어진 삶에 만족하는
    편입니다. 자기주장을 하는 경우가 드물어 무난한 사람
    으로 보이거나 존재감이 희미한 사람으로 
    여겨지기도 합니다.


    혹시 상처받지 않기 위해 스스로 몸을 웅크리는 방법을
    선택하진 않았나요? 살다가 문득 “나 여기 있어!”, 
    “누구보다 잘 해내 보고 싶어!” 하는 마음이 든다면 
    놓치지 말고 작은 용기를 내보세요. 삶에 활기를 불어
    넣어 주는 변화를 가져올지도 몰라요.

    심리적 기능 : 안정성, 유유자적, 순응
    함정 : 소극적, 애착상실
    `.trim(),
  },
  {
    label: '명품조력자',
    priority: 6,
    description: `
    나를 믿어주는 사람들과 함께 지내는 것을 좋아합니다.
    커다란 책임감을 가져야 하거나 불안한 경쟁을 해야 
    하는 자리를 선호하지 않습니다. 안정적인 환경이 주어
    졌을 때 누구보다 능률이 높아지며, 문제 해결사의 
    역할을 잘 수행합니다. 소속된 조직 내의 안정과 조화
    를 추구하며 협조적인 태도로 헌신합니다.


    반면 걱정이 많은 편이기에 안전하다고 느껴지지 
    않으면 방어적이고 회의적인 태도로 불안을 견디지 
    못하고 먼저 이별을 선언하기도 합니다.꼭 어딘가에 
    소속되어 인정을 받아야만 행복해지는 것은 아닐지도
    모릅니다. 불안한 마음은 잠시 내려두고 혼자라도 
    괜찮은, ‘온전한 나’로서의 시간을 보내보세요.

    심리적 기능 : 성실성, 순응, 협응력
    함정 : 유기불안, 방어적
    `.trim(),
  },
  {
    label: '프로헌신러',
    priority: 3,
    description: `
    마음이 따뜻하고 배려심이 많은 사람입니다. 
    늘 상대방을 먼저 생각하는 당신은 주변으로부터 
    “착하고 좋은 사람”이라는 평가를 받곤 합니다. 
    곤경에 빠진 타인을 유독 잘 발견하며, 때론 무리해서
    라도 그 사람 곁에 남기도 합니다.


    그러나 정작 자신에게 도움이 필요한 때를 잘 알아차리
    지 못하는 경우도 있습니다. 누군가에게 필요한 사람이
    되는 것은 매우 의미 있는 일이지만, 스스로 감당하기
    어렵다 느껴질 때에는 천천히 나를 들여봐 주어야 합니
    다. 따뜻한 관계를 선호하는 내가 홀로 견뎌내야 했던
    힘든 시간은 없었는지, 위로가 필요하다면 타인에게 
    했던 것처럼 스스로에게 다정한 한마디를 전해보세요.

    심리적 기능 : 이타주의, 감정이입, 보호
    함정 : 자기외면, 소진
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
        {topTwo.map((item, index) => (
          <StepWrapper key={item.label}>
            <Square active={index === currentPage} />
            <Label active={index === currentPage}>{item.label}</Label>
          </StepWrapper>
        ))}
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
          {/* <ArrowImage
            src={ArrowIcon}
            alt="Previous"
            disabled={currentPage === 0}
            reverse
            onClick={() => paginate(0)}
          /> */}
          <ArrowIcon
            size={40}
            color="#efefef"
            background="#97B6D3"
            true
            alt="Previous"
            disabled={currentPage === 0}
            onClick={() => paginate(0)}
          />
          <ArrowIcon
            size={40}
            color="#efefef"
            background="#97B6D3"
            reverse
            alt="Next"
            disabled={currentPage === 1}
            onClick={() => paginate(1)}
          />
          {/* <ArrowImage
            src={ArrowIcon}
            alt="Next"
            disabled={currentPage === 1}
            onClick={() => paginate(1)}
          /> */}
        </ButtonWrapper>
      </Pagination>
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  background-color: #97b6d3;
  padding: 30px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 200px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 6px;
    width: 150px;
    left: 18px;
    height: 3px;
    background-color: #8faac5;
    z-index: 0;
  }
`;

const StepWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1;
`;

const Square = styled.div`
  width: 14px;
  height: 14px;
  background-color: ${({ active }) => (active ? '#EFEFEF' : '#8FAAC5')};
  transition: background-color 0.3s ease;
`;

const Label = styled.span`
  margin-top: 20px;
  font-size: 18px;
  font-weight: ${({ active }) => (active ? 'bold' : 'normal')};
  color: ${({ active }) => (active ? '#EFEFEF' : '#8FAAC5')};
  transition: color 0.3s ease;
  font-family: Freesentation;
`;

const Pagination = styled.div`
  margin-top: 30px;
  width: 320px;
  height: 530px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  user-select: none;
  overflow: hidden;
`;

const ButtonWrapper = styled.div`
  position: absolute;
  bottom: 10px;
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
  line-height: 1.6;
  text-align: center;
  font-family: Freesentation;
  white-space: pre-line;
  position: absolute;
  left: 0%;
  transform: translateX(-50%);
`;

export default CategoryProgressBar;
