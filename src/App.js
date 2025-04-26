import { BrowserRouter, Routes, Route } from 'react-router-dom';
// BrowserRouter as Router,
import Home from './pages/Home.jsx';
import Intro from './pages/Intro.jsx';
import ResultPage from './pages/ResultPage.jsx';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const saveScroll = () => {
      sessionStorage.setItem('scrollY', window.scrollY);
    };
    window.addEventListener('beforeunload', saveScroll);

    return () => {
      window.removeEventListener('beforeunload', saveScroll);
    };
  }, []);

  useEffect(() => {
    const savedScrollY = sessionStorage.getItem('scrollY');
    if (savedScrollY !== null) {
      window.scrollTo(0, parseInt(savedScrollY));
    }
  }, []);
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/resultpage" element={<ResultPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
