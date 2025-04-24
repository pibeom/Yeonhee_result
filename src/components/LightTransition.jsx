import { motion } from 'framer-motion';
import styled from 'styled-components';
const LightTransition = ({ onAnimationComplete }) => {
  return (
    <Overlay>
      <Shine
        initial={{ scale: 0, opacity: 0.6 }}
        animate={{ scale: 50, opacity: 1 }}
        transition={{ duration: 5, ease: 'easeInOut' }}
        onAnimationComplete={onAnimationComplete}
      />
      <NoiseOverlay />
    </Overlay>
  );
};

export default LightTransition;

const Overlay = styled.div`
  display: flex;
  justify-content: center;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 9999;
  pointer-events: none;
`;

const Shine = motion(styled.div`
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 1) 0%,
    rgba(255, 255, 255, 0.7) 50%,
    rgba(255, 255, 255, 0) 100%
  );
  position: absolute;
  top: 8%;
  left: -13%;
  transform: translate(-50%, -50%);
  filter: blur(40px);
`);

const NoiseOverlay = styled.div`
  position: absolute;
  inset: 0;
  background-image: url('../assets/images/noise-texture.svg');
  background-size: cover;
  opacity: 0.4;
  pointer-events: none;
  z-index: 10000;
`;
