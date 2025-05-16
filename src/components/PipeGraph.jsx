import React, { useEffect, useState, forwardRef } from 'react';
import { ResponsivePie } from '@nivo/pie';
import styled from 'styled-components';
import Slider from 'react-slick';
import ConstellationSVG from './ConstellationSVG.jsx';
import ArrowIcon from '../components/ArrowIcon.jsx';

const PrevArrow = ({ onClick, currentSlide }) => (
  <ArrowWrapperLeft>
    <ArrowIcon
      onClick={onClick}
      disabled={currentSlide === 0}
      background="#4B6394"
    />
  </ArrowWrapperLeft>
);

const NextArrow = ({ onClick, slideCount, currentSlide }) => (
  <ArrowWrapperRight>
    <ArrowIcon
      onClick={onClick}
      disabled={currentSlide === slideCount - 1}
      background="#4B6394"
      reverse
    />
  </ArrowWrapperRight>
);

const ZodiacPage = forwardRef(({ inView, starScore }, ref) => {
  console.log('ZodiacPage starScore:', starScore); // <- 이걸로 해당 위치까지 값 전달되는지 확인
  return (
    <ZodiacWrapper ref={ref}>
      <ChartDesc>지금의 나를 만들어준 성장자원을 살펴 보세요.</ChartDesc>
      <ConstellationSVG inView={inView} validStarKeys={starScore} />
    </ZodiacWrapper>
  );
});

const PipeGraph = forwardRef(
  ({ data: inputData, name = '사용자', inView, starScore }, ref) => {
    const [chartData, setChartData] = useState([]);
    const [isFirstRender, setIsFirstRender] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
      setChartData([]);
      setIsFirstRender(true);

      const timeout = setTimeout(() => {
        const freshData = inputData.map((d) => ({
          ...d,
          color: d.color ?? 'rgba(255,255,255,0.1)',
        }));
        setChartData(freshData);
        setIsFirstRender(false);
      }, 200);

      return () => clearTimeout(timeout);
    }, [inputData]);

    const sliderSettings = {
      dots: false,
      arrows: true,
      infinite: false,
      speed: 500,
      swipeToSlide: true,
      beforeChange: (_, next) => setCurrentSlide(next),
      prevArrow: <PrevArrow />,
      nextArrow: <NextArrow />,
    };

    return (
      <ChartWrapper ref={ref}>
        <ChartTitle>성장자원</ChartTitle>

        <Slider {...sliderSettings}>
          {/* 슬라이드 1: 차트 */}
          <div>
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
                  animate={currentSlide === 0}
                  startAngle={0}
                  endAngle={360}
                  innerRadius={0}
                  padAngle={0}
                  cornerRadius={2}
                  isAnimated={!isFirstRender && currentSlide === 0}
                  motionConfig="molasses"
                  transitionMode="startAngle"
                  margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                  activeOuterRadiusOffset={0}
                  colors={{ datum: 'data.color' }}
                  borderWidth={1}
                  borderColor="#adadad"
                  enableArcLinkLabels={false}
                  arcLabel="id"
                  arcLabelsSkipAngle={10}
                  arcLabelsTextColor="#efefef"
                  isInteractive={false}
                  theme={{
                    labels: {
                      text: {
                        fontSize: 17,
                        fill: '#efefef',
                        fontWeight: 500,
                        // filter: 'url(#shadow)',
                      },
                    },
                  }}
                  // defs={[
                  //   {
                  //     id: 'shadow',
                  //     type: 'dropShadow',
                  //     blur: 2,
                  //     dx: 1,
                  //     dy: 1,
                  //     color: 'rgba(0,0,0,0.5)',
                  //   },
                  // ]}
                  legends={[]}
                />
              </ResponsiveWrapper>
            </ChartCanvas>

            <ChartDesc>{name} 님의 성장자원 비율</ChartDesc>
            <ChartList>
              <ItemA>
                <strong>A</strong> 나를 사랑해주고 지켜준 대상들을 의미합니다.
              </ItemA>
              <ItemB>
                <strong>B</strong> 사람들에게 받았던 다양한 심리적 지지경험을
                의미합니다.
              </ItemB>
              <ItemC>
                <strong>C</strong> 남들보다 높게 타고난 기질과 나의 강점을
                의미합니다.
              </ItemC>
              <ItemD>
                <strong>D</strong> 구체적인 기억으로 남아 쉽게 떠올릴 수 있는
                감각경험을 의미합니다.
              </ItemD>
            </ChartList>
          </div>

          {/* 슬라이드 2: 별자리 */}
          <div>
            {currentSlide === 1 && (
              <ZodiacPage inView={true} starScore={starScore} />
            )}
          </div>
        </Slider>
      </ChartWrapper>
    );
  },
);

export default PipeGraph;

// ======================== 스타일 =========================

const ChartWrapper = styled.div`
  width: 100%;
  max-width: 390px;
  padding: 20px 0px;
  position: relative;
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

const ChartList = styled.div`
  font-family: 'Freesentation';
  text-align: center;
  color: #efefef;
  white-space: pre-line;
  line-height: 28px;
  margin-bottom: 30px;
`;

const ItemA = styled.div`
  font-size: 17px;
  font-weight: 200;
  color: #fffb83;
  margin-bottom: 12px;
  line-height: 1.6;
  text-align: left;
  max-width: 348px;
  margin: 0 auto 12px;
  word-break: keep-all;
  // white-space: pre-line;
  strong {
    display: inline-block;
    width: 15px;
  }
`;

const ItemB = styled(ItemA)`
  color: #83ff83;
`;

const ItemC = styled(ItemA)`
  color: #ffabe5;
`;

const ItemD = styled(ItemA)`
  color: #86efff;
`;

const ChartCanvas = styled.div`
  position: relative;
  width: 100%;
  max-width: 300px;
  height: 300px;
  margin: 50px auto;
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
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.8);
  pointer-events: none;
  z-index: 1;
`;

const ZodiacWrapper = styled.div`
  color: #efefef;
  text-align: center;
  margin: 0px 0px 80px 0px;
`;

const ArrowWrapperLeft = styled.div`
  position: absolute;
  top: 900px;
  left: 120px;
  transform: translateY(-50%);
  z-index: 2;
`;

const ArrowWrapperRight = styled.div`
  position: absolute;
  top: 900px;
  right: 120px;
  transform: translateY(-50%);
  z-index: 2;
`;
