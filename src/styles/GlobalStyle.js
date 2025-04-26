import { createGlobalStyle } from 'styled-components';

import Freesentation100 from '../assets/fonts/Freesentation/Freesentation-1Thin.ttf';
import Freesentation200 from '../assets/fonts/Freesentation/Freesentation-2ExtraLight.ttf';
import Freesentation300 from '../assets/fonts/Freesentation/Freesentation-3Light.ttf';
import Freesentation400 from '../assets/fonts/Freesentation/Freesentation-4Regular.ttf';
import Freesentation500 from '../assets/fonts/Freesentation/Freesentation-5Medium.ttf';
import Freesentation600 from '../assets/fonts/Freesentation/Freesentation-6SemiBold.ttf';
import Freesentation700 from '../assets/fonts/Freesentation/Freesentation-7Bold.ttf';
import Freesentation800 from '../assets/fonts/Freesentation/Freesentation-8ExtraBold.ttf';

const GlobalStyle = createGlobalStyle`
  /* Reset CSS */
  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    // overflow-x: hidden;
  }

  html, body {
    width: 100%;
    height: 100%;
    font-family: 'Freesentation', 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #f8f9fa;
    overflow-x: hidden;
    display: flex;
    // align-items: center;
    justify-content: center;
  }

  @font-face {
    font-family: 'Freesentation';
    src: url(${Freesentation100}) format('truetype');
    font-weight: 100;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Freesentation';
    src: url(${Freesentation200}) format('truetype');
    font-weight: 200;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Freesentation';
    src: url(${Freesentation300}) format('truetype');
    font-weight: 300;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Freesentation';
    src: url(${Freesentation400}) format('truetype');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Freesentation';
    src: url(${Freesentation500}) format('truetype');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Freesentation';
    src: url(${Freesentation600}) format('truetype');
    font-weight: 600;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Freesentation';
    src: url(${Freesentation700}) format('truetype');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: 'Freesentation';
    src: url(${Freesentation800}) format('truetype');
    font-weight: 800;
    font-style: normal;
    font-display: swap;
  }

  /* ✅ 기타 기본 요소 초기화 */
  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    border: none;
    background: none;
    font: inherit;
    cursor: pointer;
  }

  .slick-dots li button:before {
    width: 8px;
    height: 8px;
    border-radius: 0;
    background-color: #ADADAD;
    opacity: 0.5;
    content: '';
  }

  .slick-dots li.slick-active button:before {
    background-color: #fefefe;
  }
`;

export default GlobalStyle;
