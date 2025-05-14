import React, { useRef, useState, useEffect } from 'react';
import styled from 'styled-components';
import { useLocation } from 'react-router-dom';
import FirstPage from '../container/FirstPage.jsx';
import SecondPage from '../container/SecondPage.jsx';
import ThirdPage from '../container/ThirdPage.jsx';
import OutroPage from '../container/OutroPage.jsx';
import paper from '../assets/images/paper.png';
import { motion, useInView } from 'framer-motion';

const ResultPage = () => {
  const { state } = useLocation();
  const name = state?.name || '사용자';
  const idx_user = state?.idx_user;

  const [strengthScore, setStrengthScore] = useState(0);
  const [trustScore, setTrustScore] = useState(0);
  const [relianceScore, setRelianceScore] = useState(0);

  const [budyScore, setbudyScore] = useState([]);
  const [pipeGraphScore, setpipeGrapeScore] = useState([]);
  const [starScore, setStarScore] = useState([]);

  const [raderGrapeScore, setraderGrapeScore] = useState([]);
  const [dualScore, setdualScore] = useState([]);
  const [myPhoto, setmyPhoto] = useState([]);
  const [hiIPhoto, sethiIPhoto] = useState([]);
  const [photoUrls, seturPhoto] = useState([]);

  useEffect(() => {
    if (!idx_user) return;

    const fetchScores = async () => {
      try {
        const res1 = await fetch(`/WWW/CHECK4b.cfm?idx_user=${idx_user}`);
        const val1 = await res1.text();
        setStrengthScore(parseInt(val1));

        const res2 = await fetch(`/WWW/CHECK4c.cfm?idx_user=${idx_user}`);
        const val2 = await res2.text();
        setTrustScore(parseInt(val2));

        const res3 = await fetch(`/WWW/CHECK19a.cfm?idx_user=${idx_user}`);
        const val3 = await res3.text();
        setRelianceScore(parseInt(val3));

        const res4 = await fetch(`/WWW/CHECK6a9a10a.cfm?idx_user=${idx_user}`);
        const val4 = await res4.text();
        const scores = val4.split(',').map((num) => parseInt(num));
        setbudyScore(scores);

        const res5 = await fetch(`/WWW/CHECK12a.cfm?idx_user=${idx_user}`);
        const val5 = await res5.text();
        const pipeGraphScore = val5.split(',').map((num) => parseInt(num));
        setpipeGrapeScore(pipeGraphScore);

        const res6 = await fetch(`/WWW/getData12.cfm?idx_user=${idx_user}`);
        const val6 = await res6.text();
        const starScore = val6.split(',').map((num) => parseInt(num));
        setStarScore(starScore);

        const res7 = await fetch(`/WWW/CHECK17a.cfm?idx_user=${idx_user}`);
        const val7 = await res7.text();
        const raderGrapeScore = val7.split(',').map((num) => parseInt(num));
        setraderGrapeScore(raderGrapeScore);

        const res8 = await fetch(`/WWW/CHECK18a.cfm?idx_user=${idx_user}`);
        const val8 = await res8.text();
        const dualScore = val8.split(',').map((num) => parseInt(num));
        setdualScore(dualScore);

        const response = await fetch(`/WWW/checkFile.cfm?idx_user=${idx_user}`);
        const tempRaw = await response.text();
        const temp = tempRaw.trim();

        const myPhoto = `/jpg/${idx_user}_${temp}_6A.jpg`;
        setmyPhoto(myPhoto);
        const hiIPhoto = `/jpg/${idx_user}_${temp}_28B_1.jpg`;
        sethiIPhoto(hiIPhoto);
        console.log('✅temp:', temp);
        const photoUrls = Array.from(
          { length: 9 },
          (_, i) => `/jpg/${idx_user}_${temp}_20A_${i + 1}.jpg`,
        );
        console.log('✅ 생성된 이미지 URL들:', photoUrls);
        // console.log('✅✅✅ 생성된 별:', starScore);
        // console.log('✅✅✅ 버디유형점수:', scores);
        console.log('✅ tempRaw:', tempRaw);
        console.log('✅ 최종 myPhoto:', myPhoto);
        console.log('✅ hiIPhoto:', hiIPhoto);
        console.log('✅✅✅ 유저 idx:', idx_user);

        seturPhoto(photoUrls);
      } catch (error) {
        console.error('점수 요청 실패:', error);
      }
    };

    fetchScores();
  }, [idx_user]);

  const firstTitleRef = useRef(null);
  const secondTitleRef = useRef(null);
  const thirdTitleRef = useRef(null);

  const inView1 = useInView(firstTitleRef, { once: true, amount: 1 });
  const inView2 = useInView(secondTitleRef, { once: true, amount: 1 });
  const inView3 = useInView(thirdTitleRef, { once: true, amount: 1 });

  return (
    <Container
      as={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      <Spacer />
      <FirstPageTitle
        ref={firstTitleRef}
        as={motion.h2}
        initial={{ opacity: 0, y: 20 }}
        animate={inView1 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {' '}
        나는 어떤 사람일까?{' '}
      </FirstPageTitle>
      <FirstPage
        name={name}
        strengthScore={strengthScore}
        trustScore={trustScore}
        relianceScore={relianceScore}
      />
      <SecondPageTitle
        ref={secondTitleRef}
        as={motion.h2}
        initial={{ opacity: 0, y: 20 }}
        animate={inView2 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {' '}
        꿈꾸던 다락방{' '}
      </SecondPageTitle>
      <SecondPage
        name={name}
        budyScore={budyScore}
        pipeGraphScore={pipeGraphScore}
        starScore={starScore}
      />
      <ThirdPageTitle
        ref={thirdTitleRef}
        as={motion.h2}
        initial={{ opacity: 0, y: 20 }}
        animate={inView3 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {' '}
        나의 일상{' '}
      </ThirdPageTitle>
      <ThirdPage
        name={name}
        dualScore={dualScore}
        raderGrapeScore={raderGrapeScore}
      />
      <OutroPage
        name={name}
        urPhoto={photoUrls}
        myPhoto={myPhoto}
        hiIPhoto={hiIPhoto}
      />
    </Container>
  );
};

export default ResultPage;

const Container = styled.div`
  overflow-x: hidden;
  width: 100vw;
  max-width: 390px;
  min-width: 320px;
  // min-height: 100%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  align-content: center;
  background-image: url(${paper});
`;

const FirstPageTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #97b6d3;
  margin: 0px 0px 15px 0px;
`;

const SecondPageTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #4b6394;
  margin: 840px 0px 15px 0px;
`;

const ThirdPageTitle = styled.h2`
  font-family: 'Freesentation';
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0%;
  color: #97b6d3;
  margin: 760px 0px 15px 0px;
`;

const Spacer = styled.div`
  height: 50px;
  width: 100%;
  max-width: 390px;
  min-width: 320px;
  // background: linear-gradient(to top, transparent 0%, #dfe0e0 100%);
`;
