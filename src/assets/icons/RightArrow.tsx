interface RightArrowProps {
  className?: string;
  height?: number;
  width?: number;
  color?: string;
}

const RightArrow = ({
  className,
  height = 20,
  width = 20,
  color = 'black',
}: RightArrowProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className={className}
    >
      <path
        d="M13.4818 10.832H3.33594V9.16537H13.4818L8.8151 4.4987L10.0026 3.33203L16.6693 9.9987L10.0026 16.6654L8.8151 15.4987L13.4818 10.832Z"
        fill={color}
      />
    </svg>
  );
};

export default RightArrow;
