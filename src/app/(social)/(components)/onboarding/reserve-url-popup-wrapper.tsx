import React, { useEffect } from 'react';
import { useState } from 'react';

import { Dialog, DialogContent } from '@/components/ui/dialog';

import ReserveUrlPopup from './reserve-url-popup';

interface ReserveUrlPopupWrapperProps {
  onComplete: (step: number) => void;
}

const ReserveUrlPopupWrapper = ({
  onComplete,
}: ReserveUrlPopupWrapperProps) => {
  const [isOpen, setIsOpen] = useState(false);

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
    onComplete(3);
  };
  return (
    <Dialog modal open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        className="h-fit w-fit max-w-none border-0 p-0 shadow-none"
        showCloseButton={false}
      >
        <ReserveUrlPopup onComplete={handleComplete} />
      </DialogContent>
    </Dialog>
  );
};

export default ReserveUrlPopupWrapper;
