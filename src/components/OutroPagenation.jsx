import React from 'react';
import styled from 'styled-components';
import RotatingCards from '../components/RotatingCards';
import outrobackimg from '../assets/images/outrobackimg.png';
import intersect from '../assets/images/intersect.png';
import intersectc from '../assets/images/intersectc.png';
import intersectd from '../assets/images/intersectd.png';
import photolog from '../assets/images/photolog.png';
import budyroom from '../assets/images/budyroom.png';
import highlight from '../assets/images/highlight.png';
import highlightb from '../assets/images/highlightb.png';
import budydiary from '../assets/images/budydiary.png';
// import ArrowSvg from '../components/ArrowSvg.jsx';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const OutroPagenation = ({
  name,
  step,
  onOpenModal,
  urPhoto,
  myPhoto,
  hiIPhoto,
}) => {
  console.log('urPhoto in pagenation:', urPhoto);
  console.log('myPhoto in pagenation:', myPhoto);
  return (
    <Container>
      {step !== undefined && (
        <ProgressContainer>
          <Bar>
            <Step active={step === 1} />
            <Step active={step === 2} />
            <Step active={step === 3} />
          </Bar>
        </ProgressContainer>
      )}

      {/* 페이지별 내용 */}
      <PageContent>
        {step === undefined && (
          <PageWraper>
            <MainDesc>{name} 님이 답변한 기록을 모두 확인 했어요!</MainDesc>
            <Outrobackimg src={outrobackimg} alt="물결배경1" />
            <Photolog src={photolog} alt="서류보는 여자사진" />
            <SubDescA>{`이제 화면을 오른쪽으로 넘겨 ${name} 님의 
            사진 기록을 확인해 볼까요?`}</SubDescA>
            {/* <ArrowWraper>
              <ArrowSvg />
            </ArrowWraper> */}
          </PageWraper>
        )}
        {step === 1 && (
          <PageWraper>
            <Intersect src={intersect} alt="물결배경2" />
            <Highlight src={highlight} alt="강조표시 이미지" />
            <Budyroom src={budyroom} alt="버디방 그래픽" />
            <SubDescB>{`버디의 방 안, 
액자 속 ${name} 님의 모습을 
혹시 발견하셨나요? `}</SubDescB>
          </PageWraper>
        )}
        {step === 2 && (
          <PageWraper>
            <Intersectc src={intersectc} alt="물결배경3" />
            <Highlightb src={highlightb} alt="강조표시 이미지" />
            <Budydiary src={budydiary} alt="버디일기장 그래픽" />
            <SubDescC>{`이번에는 버디와 나눈 교환일기 
                        내용을 확인해 볼까요?`}</SubDescC>
          </PageWraper>
        )}
        {step === 3 && (
          <PageWraper>
            <Intersectd src={intersectd} alt="물결배경4" />
            <RotatingCards />
            <SubDescD>{`쳇바퀴를 돌듯 지겨운 일상에 
억지로 몸을 맞추어 살아가고 있지는 않나요?`}</SubDescD>
          </PageWraper>
        )}
      </PageContent>

      {(step === 1 || step === 2 || step === 3) && (
        <ModalButton
          onClick={onOpenModal}
          urPhoto={urPhoto}
          myPhoto={myPhoto}
          hiIPhoto={hiIPhoto}
        >
          {step === 2 ? '일기 내용 확인하기' : '나의 모습 확인하기'}
        </ModalButton>
      )}
    </Container>
  );
};

export default OutroPagenation;

const Container = styled.div`
  width: 100%;
  height: 100%;
  top: 7px;
  border-radius: 20px 20px 0px 0px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  margin-top: 200px;
`;

const PageWraper = styled.div`
  width: 100%;
  // height: 620px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const MainDesc = styled.p`
  top: -120px;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: 0%;
  line-height: 28px;
  color: #adadad;
  margin: 0px 0px 0px 0px;
  white-space: pre-line;
  text-align: center;
  position: absolute;
`;

const ProgressContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  //   background-color: #f8f9fa;
  //   padding-top: 80px;
  position: absolute;
  top: -20%;
  left: 50%;
  transform: translateX(-50%);
`;

const Bar = styled.div`
  display: flex;
  background-color: #e1e1e1;
  width: 173px;
  height: 2px;
  justify-content: space-between;
  margin-bottom: 20px;
  align-items: center;
  box-shadow: 0px 1px 1px rgba(0, 0, 0, 25%);
`;

const Step = styled.div`
  width: 12px;
  height: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ active }) => (active ? '#97B6D3' : '#e1e1e1')};
  color: ${({ active }) => (active ? 'white' : 'inherit')};
  font-size: 18px;
  font-weight: bold;
  box-shadow: 0px 1px 1px rgba(0, 0, 0, 25%);
  transition:
    background 0.3s,
    color 0.3s;
`;

const ModalButton = styled.button`
  position: absolute;
  top: 540px;
  width: 80%;
  height: 50px;
  background-color: #efefef;
  font-family: Freesentation;
  font-size: 20px;
  font-weight: 600;
  color: #858784;
  padding: 12px 24px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  box-shadow: 0px 0px 2px rgba(0, 0, 0, 0.25);
`;

const PageContent = styled.div`
  position: relative;
  margin-top: 100px;
  text-align: center;
  height: 100%;
  width: 100%;
`;

const SubDescA = styled.h2`
  position: absolute;
  margin-top: 300px;
  font-family: Freesentation;
  font-weight: 400;
  font-size: 19px;
  color: #efefef;
  white-space: pre-line;
  line-height: 1.6;
`;

const SubDescB = styled.h2`
  position: absolute;
  top: 269px;
  font-family: Freesentation;
  font-weight: 400;
  font-size: 19px;
  color: #efefef;
  margin-bottom: 10px;
  white-space: pre-line;
  line-height: 1.6;
`;

const SubDescC = styled.h2`
  position: absolute;
  top: 261px;
  font-family: Freesentation;
  font-weight: 400;
  font-size: 19px;
  color: #efefef;
  margin-bottom: 10px;
  white-space: pre-line;
  line-height: 1.6;
`;

const SubDescD = styled.h2`
  position: absolute;
  top: 266px;
  font-family: Freesentation;
  font-weight: 400;
  font-size: 19px;
  color: #efefef;
  margin-bottom: 10px;
  white-space: pre-line;
  line-height: 1.6;
`;

const Outrobackimg = styled.img`
  // margin-top: 0px;
  width: 390px;
  height: 500px;
`;
const Intersect = styled.img`
  margin-top: 0px;
  width: 390px;
  height: 500px;
`;
const Intersectc = styled.img`
  margin-top: 0px;
  width: 390px;
  height: 500px;
`;

const Intersectd = styled.img`
  margin-top: 0px;
  width: 390px;
  height: 500px;
`;

const Photolog = styled.img`
  position: absolute;
  transform: translate(-50% -50%);
  top: -31px;
  left: 50px;
  max-width: 100%;
  max-height: 100%;
`;

const Budyroom = styled.img`
  position: absolute;
  top: -68px;
  left: 50px;
  width: 288px;
  height: 312px;
`;
const Budydiary = styled.img`
  position: absolute;
  top: 68px;
  left: 105px;
  width: 186px;
  height: 123px;
`;

const Highlight = styled.img`
  position: absolute;
  top: -85px;
  left: 190px;
  max-width: 100%;
  max-height: 100%;

  animation: blinking 1.5s infinite;

  @keyframes blinking {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }
`;

const Highlightb = styled.img`
  position: absolute;
  top: 25px;
  left: 160px;
  max-width: 100%;
  max-height: 100%;

  animation: blinking 1.5s infinite;

  @keyframes blinking {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }
`;

// const ArrowWraper = styled.div`
//   position: absolute;
//   bottom: 40px;
//   left: 50%;
//   transform: translateX(-50%);

//   svg {
//     width: 40px;
//     height: 40px;
//     opacity: 0.6;
//   }

//   // @keyframes slideArrow {
//   //   0%,
//   //   100% {
//   //     transform: translateX(0);
//   //   }
//   //   50% {
//   //     transform: translateX(8px);
//   //   }
//   // }
// `;
