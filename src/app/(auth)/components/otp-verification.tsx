'use client';

import { resendOtpAction } from '@/lib/actions/auth';

import React, { useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import { CustomButton } from '@/components/custom';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';

import { VerifyRequest } from '@/lib/api/types';
import { useAuth } from '@/lib/auth-context';

import VerifySuccessPopup from './verify-success-popup';
import { LOCAL_STORAGE_KEYS } from '@/lib/config/local-storage-keys';

interface OTPVerificationProps {
  credential: string;
  credentialType: 'phone' | 'email';
  requestId: string;
  onBack?: () => void;
  customVerifyHandler?: (verifyData: VerifyRequest) => Promise<{
    success: boolean;
    data?: any;
    error?: string;
  }>;
  hideSuccessPopup?: boolean;
}

const OTPVerification = ({
  credential,
  credentialType,
  requestId,
  onBack,
  customVerifyHandler,
  hideSuccessPopup = false,
}: OTPVerificationProps) => {
  const [otpValue, setOtpValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const authContext = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => {
        setResendTimer(resendTimer - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleVerifyOTP = async () => {
    if (otpValue.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const storedRequestId = localStorage.getItem(
        LOCAL_STORAGE_KEYS.VERIFICATION_REQUEST_ID
      );
      const storedCredential = localStorage.getItem(
        LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL
      );
      const storedCredentialType = localStorage.getItem(
        LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL_TYPE
      );

      const verifyData = {
        credential: storedCredential || credential,
        code: otpValue,
        method: (storedCredentialType || credentialType) as 'email' | 'phone',
        request_id: storedRequestId || requestId,
      };

      const response = customVerifyHandler
        ? await customVerifyHandler(verifyData)
        : await authContext.verifyUser(verifyData);

      if (response.success) {
        if (!customVerifyHandler) {
          // Clean up verification data
          localStorage.removeItem(LOCAL_STORAGE_KEYS.VERIFICATION_REQUEST_ID);
          localStorage.removeItem(LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL);
          localStorage.removeItem(
            LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL_TYPE
          );

          setTimeout(() => {
            router.push('/');
          }, 2200);
        }
      } else {
        setError(response.error || 'Verification failed. Please try again.');
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;

    try {
      setIsLoading(true);
      const response = await resendOtpAction({
        request_id: requestId,
        circle_id: process.env.NEXT_PUBLIC_CIRCLE_ID as string,
      });
      if (response.success && response.data?.request_id) {
        setResendMessage('OTP resent successfully');
        setResendTimer(60);
        setCanResend(false);
        setTimeout(() => {
          setResendMessage('');
        }, 3000);
      } else {
        setResendMessage('');
        setError(!response.success && response.error?.message ? response.error.message : 'Resend OTP failed. Please try again.');
      }
    } catch (error) {
      console.error('Resend OTP error:', error);
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const maskedCredential = () => {
    if (credentialType === 'phone') {
      return (
        '*'.repeat(Math.max(0, credential.length - 2)) + credential.slice(-2)
      );
    } else {
      return credential.replace(/(.{3})(.*)(@.*)/, '$1***$3');
    }
  };

  return (
    <>
      {!hideSuccessPopup && (
        <VerifySuccessPopup
          isVisible={authContext.showVerifySuccessPopup}
          onClose={() => authContext.setShowVerifySuccessPopup(false)}
        />
      )}
      <div className="w-full">
        <div className="mb-6 sm:mb-8 lg:mb-[32px]">
          <h1 className="font-secondary mb-2 text-2xl leading-normal font-bold text-[#F4F4F4] sm:mb-[8px] sm:text-3xl lg:text-[30px] 2xl:text-[32px]">
            Verify OTP
          </h1>
          <p className="font-secondary text-sm leading-[24px] font-normal text-[#A5A5A5] sm:text-base lg:text-[16px]">
            Enter your 6 digit code sent to{' '}
            <span className="text-[#D4FF33]">{maskedCredential()}</span>
          </p>
        </div>

        {onBack && (
          <div className="mb-4 sm:mb-[16px]">
            <button
              onClick={onBack}
              className="font-secondary mb-6 text-sm leading-[24px] font-normal text-[#D4FF33] hover:underline sm:mb-8 sm:text-base lg:mb-[32px] lg:text-[16px]"
            >
              Edit your {credentialType === 'phone' ? 'number' : 'email'}
            </button>
          </div>
        )}

        <div className="mb-6 sm:mb-8 lg:mb-[32px]">
          <InputOTP
            maxLength={6}
            value={otpValue}
            onChange={(value) => {
              setOtpValue(value);
              setError('');
            }}
            className="w-full justify-center"
          >
            <InputOTPGroup className="flex justify-center gap-2 sm:gap-[8px]">
              {Array.from({ length: 6 }).map((_, index) => (
                <InputOTPSlot
                  key={index}
                  index={index}
                  className="font-secondary flex h-12 w-10 items-center justify-center rounded-[8px] border border-[#3E3E3E] bg-transparent! text-lg font-medium text-white caret-white focus:border-[#D4FF33] focus:ring-1 focus:ring-[#D4FF33] data-[active=true]:border-[#D4FF33] sm:h-14 sm:w-12 sm:text-xl lg:h-[56px] lg:w-[48px] lg:text-[20px] [&>input]:[-moz-appearance:textfield] [&>input::-webkit-inner-spin-button]:appearance-none [&>input::-webkit-outer-spin-button]:appearance-none"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>
        </div>

        {error && (
          <div className="mb-4 text-left">
            <p className="font-secondary text-sm text-red-400">{error}</p>
          </div>
        )}
        {resendMessage && (
          <div className="mb-4 text-left">
            <p className="font-secondary text-sm text-[#D4FF33]">
              {resendMessage}
            </p>
          </div>
        )}

        <div className="mb-6 text-center sm:mb-8 lg:mb-[32px]">
          <p className="font-secondary text-sm leading-[24px] font-normal text-[#A5A5A5] sm:text-base lg:text-[16px]">
            Didn't get a code?{' '}
            <button
              onClick={handleResendOTP}
              disabled={!canResend}
              className={`font-secondary ${
                canResend
                  ? 'cursor-pointer text-[#D4FF33] hover:underline'
                  : 'cursor-not-allowed text-[#666666]'
              }`}
            >
              {canResend ? 'Resend' : `Resend in ${resendTimer}s`}
            </button>
          </p>
        </div>

        <CustomButton
          variant="primary"
          onClick={handleVerifyOTP}
          disabled={isLoading || otpValue.length !== 6}
          isLoading={isLoading}
          className="font-secondary w-full rounded-[8px] bg-[#D4FF33] py-3 text-base leading-[24px] font-medium text-black hover:bg-[#c4ef23] disabled:cursor-not-allowed disabled:opacity-50 sm:py-[12px] lg:h-[40px] lg:rounded-[24px] lg:text-[16px] 2xl:h-[48px]"
        >
          {isLoading ? 'Verifying...' : 'Verify'}
        </CustomButton>
      </div>
    </>
  );
};

export default OTPVerification;
