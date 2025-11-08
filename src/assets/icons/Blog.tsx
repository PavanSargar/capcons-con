import { SVGProps } from 'react';

export const Blog = ({
  width = 14,
  height = 18,
  className,
  ...props
}: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      className={className}
      viewBox="0 0 14 18"
      fill="none"
      {...props}
    >
      <path
        d="M1 15C1 14.4696 1.19754 13.9609 1.54917 13.5858C1.90081 13.2107 2.37772 13 2.875 13H13M1 15C1 15.5304 1.19754 16.0391 1.54917 16.4142C1.90081 16.7893 2.37772 17 2.875 17H13V1H2.875C2.37772 1 1.90081 1.21071 1.54917 1.58579C1.19754 1.96086 1 2.46957 1 3V15Z"
        stroke="#FF9C00"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}; 