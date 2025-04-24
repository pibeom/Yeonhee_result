// components/EgoStrengthCard.jsx
import React, { forwardRef } from 'react';
import EgoCard from './EgoCard';

const EgoStrengthCard = forwardRef(({ name, score, inView }, ref) => {
  return (
    <EgoCard
      ref={ref}
      inView={inView}
      name={name}
      score={score}
      cardTitle="자아강도"
      descriptions={{
        낮음: `삶의 다양한 문제들을 의연하게 해결해 나가고 싶지만,\n현실적인 문제에 부딪혀 타협하거나 양보하게 되는\n상황을 자주 마주하고 있네요.`,
        보통: `문제 상황에 대처하는 적절한 방법을 대체로 잘 알고\n있어요. 겉으로는 태연해 보여도, 그렇지 않은 진짜\n속마음과 마주하게 될 때도 있겠네요.`,
        높음: `삶의 다양한 문제들을 해결하며 스스로를 지켜내는\n건강하고 단단한 내면을 가졌네요.`,
      }}
      interpretations={{
        낮음: `나도 모르게 찾아오는 불안이나 부정적인 생각에 새로\n운 것을 시도하기보다는 안전한 선택을 통해 스스로를\n지켜내고 있을 거예요.`,
        보통: `사회의 기대에 맞추어 열심히 살다 보면, 가끔 나 자신\n을 잃어버렸다는 기분이 들 때도 있죠. 그럴 땐 나만의\n방식으로 그 상황에 대한 감정을 표출하고, 스스로 선\n택하고 실행할 수 있는 용기를 가져보세요. 때론 작은\n용기가 찬란한 변화의 시작점이 되어줄 수 있으니까요.`,
        높음: `결과를 예측할 수 없는 새로운 상황 속에서도 나의\n의지와 선택을 따라 시도하고 책임지는 멋진 삶의\n태도를 가지고 있어요. 알 수 없는 미래가 주는 두려움\n에 휘둘리지 않고 긍정적인 사고를 통해 스스로 성장\n할 수 있는 부분을 찾아내려 노력하는 사람이에요.`,
      }}
    />
  );
});

export default EgoStrengthCard;
