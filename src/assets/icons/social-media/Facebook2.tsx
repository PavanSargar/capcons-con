import React from 'react';

interface Facebook2Props {
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}

const Facebook2 = ({
  width = 32,
  height = 32,
  color = 'white',
  className,
  ...props
}: Facebook2Props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 32 32"   
      fill="none"
    >
      <g clip-path="url(#clip0_1344_919)">
        <path
          d="M6.10449 0C2.79081 0 0.104492 2.68632 0.104492 6C0.104492 8.81376 2.04177 11.1749 4.65513 11.8234V7.8336H3.41793V6H4.65513V5.20992C4.65513 3.16776 5.57937 2.2212 7.58433 2.2212C7.96449 2.2212 8.62041 2.29584 8.88873 2.37024V4.03224C8.74713 4.01736 8.50113 4.00992 8.19561 4.00992C7.21185 4.00992 6.83169 4.38264 6.83169 5.35152V6H8.79153L8.45481 7.8336H6.83169V11.9561C9.80265 11.5973 12.1047 9.06768 12.1047 6C12.1045 2.68632 9.41817 0 6.10449 0Z"
          fill={color}
          fillOpacity="0.5"
        />
      </g>
      <defs>
        <clipPath id="clip0_1344_919">
          <rect
            width="12"
            height="12"
            fill="white"
            transform="translate(0.104492)"
          />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Facebook2;
