import { useEffect, useState } from 'react';

/**
 * Custom hook to detect if the current viewport is mobile size
 * @param breakpoint - The breakpoint in pixels to determine mobile (default: 1024)
 * @returns boolean indicating if the current viewport is mobile
 */
export const useIsMobile = (breakpoint: number = 1024): boolean => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };

    // Initial check
    checkIsMobile();

    // Add event listener for resize
    window.addEventListener('resize', checkIsMobile);

    // Cleanup event listener on unmount
    return () => window.removeEventListener('resize', checkIsMobile);
  }, [breakpoint]);

  return isMobile;
};
