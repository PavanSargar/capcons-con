import { SVGProps } from 'react';

export const Menu = ({
  width = 24,
  height = 24,
  className,
  ...props
}: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <rect x="5" y="16.1992" width="14" height="1.6" rx="0.8" fill="white" />
      <rect x="5" y="11.1992" width="8" height="1.6" rx="0.8" fill="white" />
      <rect x="5" y="6.19922" width="14" height="1.6" rx="0.8" fill="white" />
    </svg>
  );
};
