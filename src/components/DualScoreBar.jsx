import React, { useEffect, useState, useRef, forwardRef } from 'react';
import styled from 'styled-components';
import { motion, animate, useInView, AnimatePresence } from 'framer-motion';

const DualScoreBar = forwardRef(
  (
    { leftValue = 0, rightValue = 0, leftLabel = '존중', rightLabel = '성장' },
    ref,
  ) => {
    const [progress, setProgress] = useState(0);
    const [leftProgress, setLeftProgress] = useState(0);
    const [rightProgress, setRightProgress] = useState(0);
    const [leftWidthAnim, setLeftWidthAnim] = useState(0);
    const [rightWidthAnim, setRightWidthAnim] = useState(0);

    const left = Math.max(0, Math.min(100, leftValue));
    const right = Math.max(0, Math.min(100, rightValue));

    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true });

    useEffect(() => {
      if (!isInView) return;

      const delay = 500;

      const timeout = setTimeout(() => {
        animate(0, 1, {
          duration: 1,
          onUpdate: (v) => {
            setProgress(v);
            setLeftProgress(Math.round(left * v));
            setRightProgress(Math.round(right * v));
            setLeftWidthAnim((left / 2) * v);
            setRightWidthAnim((right / 2) * v);
          },
        });
      }, delay);

      return () => clearTimeout(timeout);
    }, [isInView, left, right]);

    return (
      <Wrapper>
        <BarContainer ref={containerRef}>
          <BarBackground />
          <CenterLine />

          {/* 왼쪽 막대 */}
          <Fill
            as={motion.div}
            animate={{ width: `${leftWidthAnim}%` }}
            transition={{ duration: 0 }}
            style={{
              right: '50%',
              transformOrigin: 'right',
            }}
          />

          {/* 오른쪽 막대 */}
          <Fill
            as={motion.div}
            animate={{ width: `${rightWidthAnim}%` }}
            transition={{ duration: 0 }}
            style={{
              left: '50%',
              transformOrigin: 'left',
            }}
          />

          <AnimatePresence>
            {/* 왼쪽 라벨 */}
            {left > 0 && progress === 1 && (
              <>
                <LabelWithTriangle
                  initial={{ opacity: 0, x: `-50%`, y: -5 }}
                  animate={{ opacity: 1, x: `-50%`, y: 0 }}
                  transition={{ duration: 1 }}
                  style={{ left: `calc(50% - ${leftWidthAnim}%)` }}
                >
                  <Triangle />
                  <LabelText>{leftLabel}</LabelText>
                </LabelWithTriangle>
                <PercentText
                  initial={{ opacity: 0, x: `-50%`, y: -5 }}
                  animate={{ opacity: 1, x: `-50%`, y: 0 }}
                  transition={{ duration: 1 }}
                  style={{ left: `calc(50% - ${leftWidthAnim}%)` }}
                >
                  {leftProgress}%
                </PercentText>
              </>
            )}

            {/* 오른쪽 라벨 */}
            {right > 0 && progress === 1 && (
              <>
                <LabelWithTriangle
                  initial={{ opacity: 0, x: `-50%`, y: -5 }}
                  animate={{ opacity: 1, x: `-50%`, y: 0 }}
                  transition={{ duration: 1 }}
                  style={{ left: `calc(50% + ${rightWidthAnim}%)` }}
                >
                  <Triangle />
                  <LabelText>{rightLabel}</LabelText>
                </LabelWithTriangle>
                <PercentText
                  initial={{ opacity: 0, x: `-50%`, y: -5 }}
                  animate={{ opacity: 1, x: `-50%`, y: 0 }}
                  transition={{ duration: 1 }}
                  style={{ left: `calc(50% + ${rightWidthAnim}%)` }}
                >
                  {rightProgress}%
                </PercentText>
              </>
            )}
          </AnimatePresence>
        </BarContainer>
      </Wrapper>
    );
  },
);

export default DualScoreBar;

// -------- styled-components --------
const Wrapper = styled.div`
  width: 100%;
  margin-top: 40px;
  max-width: 320px;
  background-color: #97b6d3;
  padding: 40px 15px;
`;

const BarContainer = styled.div`
  position: relative;
  height: 20px;
  width: 100%;
`;

const BarBackground = styled.div`
  position: absolute;
  top: -5%;
  left: 0%;
  width: 100%;
  height: 100%;
  background-image: repeating-linear-gradient(
    to right,
    #9eb0c3,
    #9eb0c3 2px,
    transparent 1px,
    transparent calc(100% / 8)
  );
  background-color: rgba(255, 255, 255, 0.15);
  border: 2px solid #9eb0c3;
`;

const Fill = styled(motion.div)`
  position: absolute;
  height: 90%;
  background-color: #e9ebed;
`;

const CenterLine = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  width: 2px;
  height: 100%;
  background-color: #9eb0c3;
  z-index: 2;
`;

const LabelWithTriangle = styled(motion.div)`
  position: absolute;
  top: -33px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  pointer-events: none;
`;

const LabelText = styled.span`
  color: #efefef;
  font-size: 14px;
  white-space: nowrap;
  font-weight: 500;
  font-family: 'Freesentation';
  text-shadow: 0px 0px 1px rgb(0 0 0 / 25%);
`;

const Triangle = styled.div`
  margin-top: 4px;
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 9px solid #efefef;
`;

const PercentText = styled(motion.div)`
  position: absolute;
  top: 23px;
  transform: translateX(-50%);
  color: #efefef;
  font-size: 14px;
  font-weight: 500;
  font-family: 'Freesentation';
  text-align: center;
  text-shadow: 0px 0px 1px rgb(0 0 0 / 25%);
`;
