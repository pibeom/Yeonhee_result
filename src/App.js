import './app.css';
import Card from './components/Card.jsx';
import DatePickerSpinner from './components/DatePickerSpinner.jsx';
import Home from './pages/Home.jsx';
import NumberKeypad from './components/NumberKeypad.jsx';

function App() {
  return (
    <div className="app">
      <NumberKeypad />
      {/* <DatePickerSpinner /> */}
      {/* <Card
        title="번지수를 입력해주세요."
        onAction={() => alert('확인 버튼 클릭')}
      /> */}
      {/* <Home /> */}
    </div>
  );
}

export default App;
