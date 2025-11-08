import React from 'react';

interface CircleProps {
  color?: string;
  height?: number;
  width?: number;
}

const Circle = ({ color = '#D9D9D9', height = 6, width = 6 }: CircleProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 6 6"
      fill="none"
    >
      <circle cx="3" cy="3" r="3" fill="#D9D9D9" />
    </svg>
  );
};

export default Circle;
