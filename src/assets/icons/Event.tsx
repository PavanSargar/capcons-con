import { SVGProps } from 'react';

export const Event = ({
  width = 24,
  height = 24,
  className,
  ...props
}: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <path
        d="M12.4444 3L3 13.8H11.5L10.5556 21L20 10.2H11.5L12.4444 3Z"
        stroke="#FF9C00"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}; 