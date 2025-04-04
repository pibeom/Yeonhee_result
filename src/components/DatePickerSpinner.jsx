import React, { useState, useEffect, useRef } from 'react';
import './DatePickerSpinner.css';

const generateArray = (start, end) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

const DraggableColumn = ({
  values,
  selectedValue,
  setSelectedValue,
  placeholder,
}) => {
  const containerRef = useRef(null);
  const startY = useRef(0);
  const currentIndex = useRef(-1); // 초기엔 선택 없음
  const isDragging = useRef(false);
  const [offset, setOffset] = useState(0);
  const [isActive, setIsActive] = useState(false); // 드래그 여부 상태
  const itemHeight = 40;
  const visibleCount = 3;

  const handleMouseDown = (e) => {
    isDragging.current = true;
    setIsActive(true); // 드래그 시작
    startY.current = e.clientY;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const deltaY = e.clientY - startY.current;

    if (Math.abs(deltaY) > itemHeight / 2) {
      let newIndex =
        currentIndex.current === -1
          ? 0
          : currentIndex.current + (deltaY < 0 ? 1 : -1);

      if (newIndex < 0) newIndex = 0;
      if (newIndex >= values.length) newIndex = values.length - 1;

      currentIndex.current = newIndex;
      setSelectedValue(values[newIndex]);

      setOffset(0);
      startY.current = e.clientY;
    } else {
      setOffset(deltaY);
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    setOffset(0);
    setIsActive(false); // 드래그 종료
  };

  return (
    <div
      className="spinner-column"
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* 중앙 선택 영역 표시 */}
      <div className={`selected-overlay ${isActive ? 'active' : ''}`} />

      <div
        className="spinner-list"
        style={{
          transform: `translateY(calc(${offset}px - ${
            currentIndex.current === -1 ? 0 : currentIndex.current * itemHeight
          }px + ${((visibleCount - 1) / 2) * itemHeight}px))`,
          transition: isDragging.current ? 'none' : 'transform 0.2s ease-out',
        }}
      >
        {currentIndex.current === -1 ? (
          <div className="spinner-item selected">{placeholder}</div>
        ) : (
          values.map((value, index) => (
            <div
              key={index}
              className={`spinner-item ${index === currentIndex.current ? 'selected' : ''} ${
                index === currentIndex.current || isActive
                  ? 'visible'
                  : 'hidden'
              }`}
            >
              {value}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const DatePickerSpinner = ({ onComplete }) => {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(null);
  const [month, setMonth] = useState(null);
  const [day, setDay] = useState(null);

  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);
  const months = generateArray(1, 12);
  const days = generateArray(1, 31);

  const handleComplete = () => {
    if (year && month && day) {
      const selectedDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      console.log('선택된 날짜:', selectedDate);
      if (onComplete) onComplete(selectedDate);
    } else {
      alert('년/월/일을 모두 선택해 주세요.');
    }
  };

  return (
    <div className="spinner-wrapper">
      <div className="spinner-container">
        <DraggableColumn
          values={years}
          selectedValue={year}
          setSelectedValue={setYear}
          placeholder="년"
        />
        <DraggableColumn
          values={months}
          selectedValue={month}
          setSelectedValue={setMonth}
          placeholder="월"
        />
        <DraggableColumn
          values={days}
          selectedValue={day}
          setSelectedValue={setDay}
          placeholder="일"
        />
      </div>

      {/* 입력 완료 버튼 */}
      <button className="spinner-complete-button" onClick={handleComplete}>
        입력 완료
      </button>
    </div>
  );
};

export default DatePickerSpinner;
