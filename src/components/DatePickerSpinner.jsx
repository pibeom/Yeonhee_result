import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';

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
  const isDragging = useRef(false);
  const [offset, setOffset] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const itemHeight = 40;
  const visibleCount = 3;

  const currentIndex = values.findIndex(
    (v) => String(v) === String(selectedValue),
  );

  const startDrag = (clientY) => {
    isDragging.current = true;
    setIsActive(true);
    startY.current = clientY;
  };

  const moveDrag = (clientY) => {
    if (!isDragging.current) return;

    const deltaY = clientY - startY.current;
    if (Math.abs(deltaY) > itemHeight / 2) {
      let newIndex = currentIndex + (deltaY < 0 ? 1 : -1);
      newIndex = Math.max(0, Math.min(newIndex, values.length - 1));
      setSelectedValue(values[newIndex]);
      setOffset(0);
      startY.current = clientY;
    } else {
      setOffset(deltaY);
    }
  };

  const stopDrag = () => {
    isDragging.current = false;
    setOffset(0);
    setIsActive(false);
  };

  useEffect(() => {
    const handleMouseMove = (e) => moveDrag(e.clientY);
    const handleMouseUp = stopDrag;
    const handleTouchMove = (e) => {
      e.preventDefault();
      moveDrag(e.touches[0].clientY);
    };
    const handleTouchEnd = stopDrag;

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [currentIndex]);

  return (
    <StyledSpinnerColumn
      ref={containerRef}
      onMouseDown={(e) => {
        e.preventDefault();
        startDrag(e.clientY);
      }}
      onTouchStart={(e) => {
        e.preventDefault();
        startDrag(e.touches[0].clientY);
      }}
    >
      <SelectedOverlay active={isActive} />
      <StyledSpinnerList
        style={{
          transform: `translateY(${
            offset -
            currentIndex * itemHeight +
            ((visibleCount - 1) / 2) * itemHeight
          }px)`,
          transition: isDragging.current ? 'none' : 'transform 0.2s ease-out',
        }}
      >
        {values.map((value, index) => (
          <StyledSpinnerItem
            key={index}
            selected={index === currentIndex}
            visible={index === currentIndex || isActive}
          >
            {value}
          </StyledSpinnerItem>
        ))}
      </StyledSpinnerList>
    </StyledSpinnerColumn>
  );
};

const DatePickerSpinner = ({ onComplete }) => {
  const today = new Date();

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [day, setDay] = useState(today.getDate());

  const years = generateArray(
    today.getFullYear() - 100,
    today.getFullYear(),
  ).reverse();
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
    <SpinnerWrapper>
      <SpinnerContainer>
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
      </SpinnerContainer>
      <CompleteButton onClick={handleComplete}>입력 완료</CompleteButton>
    </SpinnerWrapper>
  );
};

export default DatePickerSpinner;

// 💅 스타일드 컴포넌트들

const SpinnerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 299px;
  padding: 20px;
`;

const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  height: 299px;
  padding: 10px;
  background: #f0f0f0;
  border-radius: 10px;
  position: relative;
`;

const StyledSpinnerColumn = styled.div`
  width: 80px;
  height: 120px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  cursor: grab;
`;

const StyledSpinnerList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const StyledSpinnerItem = styled.div`
  height: 40px;
  line-height: 40px;
  text-align: center;
  user-select: none;
  transition:
    color 0.2s,
    transform 0.2s,
    opacity 0.2s;
  opacity: ${(props) => (props.visible ? 1 : 0.3)};
  font-size: ${(props) => (props.selected ? '18px' : '16px')};
  color: ${(props) => (props.selected ? '#858784' : '#bababa')};
  font-weight: ${(props) => (props.selected ? 'bold' : 'normal')};
  transform: ${(props) => (props.selected ? 'scale(1.2)' : 'scale(1)')};
`;

const SelectedOverlay = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 40px;
  background: ${(props) =>
    props.active ? 'rgba(0, 0, 0, 0.05)' : 'transparent'};
  transform: translateY(-50%);
  border-radius: ${(props) => (props.active ? '5px' : '0')};
  transition: background 0.2s;
  pointer-events: none;
`;

const CompleteButton = styled.button`
  margin-top: 20px;
  width: 330px;
  height: 50px;
  padding: 12px 0;
  background-color: #e1e1e1;
  color: #858784;
  border: none;
  border-radius: 10px;
  box-shadow: 0px 0px 2px 0px rgb(0 0 0 / 25%);
  cursor: pointer;
  font-size: 20px;
  font-family: 'Freesentation';
  font-weight: 600;
  transition: background-color 0.3s;

  &:hover {
    background-color: #858784;
    color: #efefef;
  }
`;
