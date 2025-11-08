'use client';

import React, { memo, useEffect, useState } from 'react';

import LandingPopup from './landing-popup';

type Props = {};

const PopupContainer = (props: Props) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const isFirstTimeVisit = sessionStorage.getItem('isFirstVisitCapcons');
    if (!isFirstTimeVisit) {
      const timer = setTimeout(() => {
        setOpen(true);
        sessionStorage.setItem('isFirstVisitCapcons', 'true');
      }, 15000);
      return () => {
        clearTimeout(timer);
        sessionStorage.setItem('isFirstVisitCapcons', 'false');
      };
    }
  }, []);

  return (
    <div>
      <LandingPopup open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default memo(PopupContainer);
