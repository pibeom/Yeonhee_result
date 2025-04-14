const ArrowIcon = ({
  size = 40,
  color = '#FFFFFF',
  background = '#94BADA',
  reverse = false,
  onClick, // ← 추가
  disabled = false, // ← 선택적
}) => {
  const rotation = reverse ? 'rotate(180deg)' : 'none';
  const pointer = disabled ? 'default' : 'pointer';
  const opacity = disabled ? 0.4 : 1;

  return (
    <div
      onClick={!disabled ? onClick : undefined} // ← 적용
      style={{
        width: size,
        height: size,
        backgroundColor: background,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.3)',
        transform: rotation,
        cursor: pointer,
        opacity,
        transition: 'opacity 0.3s ease',
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15 6L7 12L15 18"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default ArrowIcon;
