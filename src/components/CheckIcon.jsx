import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';

const CheckIcon = forwardRef(
  (
    {
      circleColor = '#3E5A8A',
      strokeColor = 'white',
      circleRadius = '13',
      circleStroke = '#97B6D3',
      inView = true,
    },
    ref,
  ) => {
    return (
      <motion.svg
        ref={ref}
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 원 배경 */}
        <circle
          cx="13"
          cy="13"
          r={circleRadius}
          fill={circleColor}
          stroke={circleStroke}
          stroke-width="2px"
        />

        {/* 체크 선 */}
        <motion.path
          d="M7 14L11 18L18 10"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{
            duration: 0.9,
            ease: 'easeInOut',
          }}
        />
      </motion.svg>
    );
  },
);

export default CheckIcon;
