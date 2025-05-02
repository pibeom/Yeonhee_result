const ArrowSvg = ({
  size = 40,
  color = '#fff',
  reverse = false,
  onClick,
  disabled = false,
}) => {
  const rotation = reverse ? 'rotate(180deg)' : 'none';
  const opacity = disabled ? 0.3 : 1;
  const cursor = disabled ? 'default' : 'pointer';

  return (
    <div
      onClick={!disabled ? onClick : undefined}
      style={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: rotation,
        opacity,
        cursor,
        transition: 'opacity 0.2s ease',
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M9 6l6 6-6 6"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default ArrowSvg;
