'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { getImageUrl } from '@/lib/utils';

interface InfiniteScrollTextProps {
  texts: string[];
  className?: string;
  textClassName?: string;
  speed?: number;
  rotation?: string;
  iconSpacing?: string;
  itemSpacing?: string;
}

const InfiniteScrollText: React.FC<InfiniteScrollTextProps> = ({
  texts,
  className = '',
  textClassName = '',
  speed = 0.5,
  rotation = '0deg',
  iconSpacing = '1rem',
  itemSpacing = '2rem',
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const setupInfiniteScroll = (element: HTMLDivElement) => {
      if (!element) return;

      const scrollContent = element.querySelector('.scroll-content') as HTMLDivElement;
      if (!scrollContent) return;

      // Clear any existing clones
      const existingClones = element.querySelectorAll('.scroll-content:not(:first-child)');
      existingClones.forEach(clone => clone.remove());

      // Create new clone
      const clone = scrollContent.cloneNode(true) as HTMLDivElement;
      clone.classList.add('scroll-clone');
      element.appendChild(clone);

      let scrollPosition = 0;
      const contentWidth = scrollContent.offsetWidth;

      const animate = () => {
        scrollPosition -= speed;

        // Reset position when the first content is completely off-screen
        if (Math.abs(scrollPosition) >= contentWidth) {
          scrollPosition = 0;
        }

        element.style.transform = `translateX(${scrollPosition}px)`;
        animationRef.current = requestAnimationFrame(animate);
      };

      // Cancel any existing animation
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      animate();
    };

    if (scrollRef.current) {
      setupInfiniteScroll(scrollRef.current);
    }

    // Cleanup function
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [speed, texts]); // Added texts as dependency

  const renderTextWithIcons = () => {
    const items: React.ReactNode[] = [];
    
    texts.forEach((text, index) => {
      // Add text
      items.push(
        <span
          key={`text-${index}`}
          className={`${textClassName} text-[28px] flex-shrink-0`}
        >
          {text}
        </span>
      );
      
      // Add consistent spacing after text
      items.push(
        <div key={`gap-after-text-${index}`} className="w-4 lg:w-[100px] flex-shrink-0" />
      );
      
      // Add icon
      items.push(
        <Image
          key={`icon-${index}`}
          src={getImageUrl('marketing/about-us/north-start-icon.svg')}
          alt=""
          width={111}
          height={111}
          className="h-8 w-8 lg:h-[111px] lg:w-[111px] flex-shrink-0"
        />
      );
      
      // Add consistent spacing after icon
      items.push(
        <div key={`gap-after-icon-${index}`} className="w-4 lg:w-[100px] flex-shrink-0" />
      );
    });
    
    return items;
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <div
        className={`flex items-center whitespace-nowrap ${className}`}
        style={{ transform: `rotate(${rotation})` }}
      >
        <div
          ref={scrollRef}
          className="flex items-center"
          style={{ willChange: 'transform' }}
        >
          <div className="scroll-content flex items-center">
            {renderTextWithIcons()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfiniteScrollText;