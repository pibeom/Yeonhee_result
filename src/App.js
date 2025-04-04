import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Intro from './pages/Intro.jsx';
import ResultPage from './pages/ResultPage.jsx';

function App() {
  return (
    <div className="app">
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/resultpage" element={<ResultPage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
