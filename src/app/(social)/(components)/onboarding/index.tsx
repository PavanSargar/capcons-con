'use client';

import React, { useState } from 'react';

import { useAuth } from '@/lib/auth-context';
import { LOCAL_STORAGE_KEYS } from '@/lib/config/local-storage-keys';

import InterestPopupWrapper from './interest-popup-wrapper';
import InvitePopupWrapper from './invite-popup-wrapper';
import ReserveUrlPopupWrapper from './reserve-url-popup-wrapper';

const Onboarding = () => {
  const { shouldStartOnboarding, setShouldStartOnboarding } = useAuth();
  const [step, setStep] = useState(1);

  const steps = {
    1: {
      step: 1,
      component: InterestPopupWrapper,
    },
    2: {
      step: 2,
      component: InvitePopupWrapper,
    },
    3: {
      step: 3,
      component: ReserveUrlPopupWrapper,
    },
  } as any;

  const handleComplete = (step: number) => {
    setTimeout(() => {
      if (step === 3) {
        localStorage.removeItem(LOCAL_STORAGE_KEYS.START_ONBOARDING);
        localStorage.setItem(LOCAL_STORAGE_KEYS.FINISH_ONBOARDING, 'true');
        setShouldStartOnboarding(false);
      } else {
        setStep(step + 1);
      }
    }, 300);
  };

  const StepComponent = steps[step]?.component;

  if (!shouldStartOnboarding || !StepComponent) {
    return null;
  }

  return <StepComponent onComplete={handleComplete} />;
};

export default Onboarding;
