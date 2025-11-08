'use client';

import React, { useEffect, useState } from 'react';

import { Dialog, DialogContent } from '@/components/ui/dialog';

import InvitePopup from './invite-popup';

interface InvitePopupWrapperProps {
  onComplete: (step: number) => void;
}

const InvitePopupWrapper = ({ onComplete }: InvitePopupWrapperProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    setShouldRender(true);
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    onComplete(2);
  };

  const handleSkip = () => {
    handleClose();
  };

  const handleInviteNow = () => {
    handleClose();
  };

  if (!shouldRender) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent
        className="h-fit w-fit max-w-none border-0 bg-transparent p-0 shadow-none"
        showCloseButton={false}
      >
        <InvitePopup onSkip={handleSkip} onInviteNow={handleInviteNow} />
      </DialogContent>
    </Dialog>
  );
};

export default InvitePopupWrapper;
