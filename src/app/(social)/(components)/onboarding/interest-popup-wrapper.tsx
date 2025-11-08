'use client';

import React, { useEffect, useState } from 'react';

import { Dialog, DialogContent } from '@/components/ui/dialog';

import InterestPopup from './interest-popup';
import { cn } from '@/lib';
import { useTheme } from 'next-themes';

interface InterestPopupWrapperProps {
  onComplete: (step: number) => void;
}

const InterestPopupWrapper = ({ onComplete }: InterestPopupWrapperProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const theme = useTheme()
  const isDark = theme.resolvedTheme === 'dark'

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1000);

    return () => {
      clearTimeout(timer);
      setIsOpen(false);
    };
  }, []);

  const handleComplete = () => {
    if (selectedInterests.length >= 5) {
      setIsOpen(false);
      onComplete(1);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <Dialog modal open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        className={cn('h-fit w-fit max-w-none border-0 p-0 shadow-none', isDark ? 'bg-transparent' : 'bg-white')}
        showCloseButton={false}
      >
        <InterestPopup
          onInterestToggle={(interest) => {
            setSelectedInterests((prev) =>
              prev.includes(interest)
                ? prev.filter((i) => i !== interest)
                : [...prev, interest]
            );
          }}
          onComplete={handleComplete}
          onClose={handleClose}
          isDarkTheme={isDark}
        />
      </DialogContent>
    </Dialog>
  );
};

export default InterestPopupWrapper;
