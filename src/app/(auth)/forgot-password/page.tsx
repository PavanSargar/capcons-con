'use client';

import { zodResolver } from '@hookform/resolvers/zod';

import React, { useState } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Check, Eye, EyeOff } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { CustomButton } from '@/components/custom';
import EmailPhoneInput from '@/components/custom/email-phone-input';
import { Input } from '@/components/ui/input';

import {
  forgotPasswordAction,
  resetPasswordAction,
  verifyAction,
} from '@/lib/actions/auth';
import {
  ForgotPasswordRequest,
  ResetPasswordRequest,
  VerifyRequest,
} from '@/lib/api/types';
import {
  type ForgotPasswordFormData,
  forgotPasswordSchema,
  type ResetPasswordFormData,
  resetPasswordSchema,
} from '@/lib/validations/auth';

import OTPVerification from '../components/otp-verification';
import Wrapper from '../components/wrapper';

type ForgotPasswordStep =
  | 'forgot-password'
  | 'otp-verification'
  | 'reset-password'
  | 'success';

const ForgotPassword = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] =
    useState<ForgotPasswordStep>('forgot-password');
  const [inputType, setInputType] = useState<'phone' | 'email'>('email');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [requestId, setRequestId] = useState<string>('');
  const [credential, setCredential] = useState<string>('');
  const [sendingOtp, setSendingOtp] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const forgotPasswordForm = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { emailOrPhone: '' },
  });

  const resetPasswordForm = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { newPassword: '', confirmPassword: '' },
  });

  const handleEmailPhoneInputChange = (
    value: string,
    type: 'phone' | 'email'
  ) => {
    setInputType(type);
    forgotPasswordForm.setValue('emailOrPhone', value, {
      shouldValidate: true,
    });
  };

  const onForgotPasswordSubmit = async (data: ForgotPasswordFormData) => {
    setSendingOtp(true);
    try {
      const requestData: ForgotPasswordRequest = {
        credential: data.emailOrPhone,
        country_code: '91',
        circle_id: process.env.NEXT_PUBLIC_CIRCLE_ID as string,
      };

      const response = await forgotPasswordAction(requestData);
      console.log('forgot password response: ', response);

      if (response.success && response.data?.request_id) {
        setRequestId(response.data.request_id);
        setCredential(data.emailOrPhone);
        setCurrentStep('otp-verification');
        setSendingOtp(false);
      } else if (!response.success) {
        setError(
          response.error?.message || 'Failed to send OTP. Please try again.'
        );
      }
    } catch (error) {
      console.error('Forgot password error:', error);
    } finally {
      setSendingOtp(false);
    }
  };

  const handleForgotPasswordVerification = async (
    verifyData: VerifyRequest
  ) => {
    try {
      const response = await verifyAction({
        ...verifyData,
        password_reset: 'yes',
      });

      if (response) {
        setCurrentStep('reset-password');
        return { success: true, data: response };
      } else {
        return {
          success: false,
          error: 'Verification failed. Please try again.',
        };
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      return { success: false, error: 'An error occurred. Please try again.' };
    }
  };

  const onResetPasswordSubmit = async (data: ResetPasswordFormData) => {
    try {
      const resetData: ResetPasswordRequest = {
        credential: credential,
        new_password: data.newPassword,
      };

      const response = await resetPasswordAction(resetData);

      console.log('reset password response: ', response);

      if (response) {
        setCurrentStep('success');
        setTimeout(() => {
          router.push('/login');
        }, 3000);
      }
    } catch (error) {
      console.error('Reset password error:', error);
    }
  };

  const renderForgotPasswordStep = () => (
    <form
      onSubmit={forgotPasswordForm.handleSubmit(onForgotPasswordSubmit)}
      className="w-full"
    >
      <div>
        <div className="mb-6 sm:mb-8 lg:mb-[32px] 2xl:mb-[36px]">
          <h1 className="font-secondary text-2xl leading-normal font-bold text-[#F4F4F4] sm:text-3xl lg:text-[30px] 2xl:text-[32px]">
            Forgot Password
          </h1>
          <p className="font-secondary text-base leading-[24px] font-normal text-[#A5A5A5] sm:text-lg lg:text-[16px]">
            Trouble with logging in?
          </p>
        </div>

        <div className="mb-12 sm:mb-16 lg:mb-[80px]">
          <EmailPhoneInput
            value={forgotPasswordForm.watch('emailOrPhone')}
            onChange={handleEmailPhoneInputChange}
            placeholder="Email or Phone Number"
            className="font-secondary"
          />
          {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
          {forgotPasswordForm.formState.errors.emailOrPhone && (
            <p className="mt-1 text-sm text-red-500">
              {forgotPasswordForm.formState.errors.emailOrPhone.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <CustomButton
          type="submit"
          disabled={sendingOtp || forgotPasswordForm.formState.isSubmitting}
          isLoading={sendingOtp || forgotPasswordForm.formState.isSubmitting}
          className="font-secondary mb-6 w-full rounded-[24px] bg-[#D4FF33] px-4 py-3 text-base leading-[24px] font-medium text-black hover:bg-[#c4ef23] disabled:cursor-not-allowed disabled:opacity-50 sm:mb-8 sm:px-6 sm:py-4 lg:mb-[32px] lg:h-[38px] lg:px-[24px] lg:py-[16px] lg:text-[16px] 2xl:h-[48px]"
        >
          {sendingOtp || forgotPasswordForm.formState.isSubmitting
            ? 'Sending...'
            : 'Send OTP'}
        </CustomButton>

        <div className="">
          <div className="mb-4 flex items-center gap-3 sm:mb-[16px] sm:gap-[12px]">
            <span className="h-[0.5px] flex-1 bg-[#C9C9C9]"></span>
            <p className="font-secondary text-center text-sm leading-[24px] font-normal text-nowrap text-[#C9C9C9] sm:text-base lg:text-[16px]">
              Or continue with
            </p>
            <span className="h-[0.5px] flex-1 bg-[#C9C9C9]"></span>
          </div>
          <Link
            href="/login"
            className="font-secondary block text-center text-sm leading-[24px] font-normal text-[#D4FF33] hover:underline sm:text-left sm:text-base lg:text-[16px]"
          >
            Login with different account
          </Link>
        </div>
      </div>
    </form>
  );

  const renderResetPasswordStep = () => (
    <form
      onSubmit={resetPasswordForm.handleSubmit(onResetPasswordSubmit)}
      className="w-full"
    >
      <div className="mb-6 sm:mb-8 lg:mb-[32px]">
        <h1 className="font-secondary text-2xl leading-normal font-bold text-[#F4F4F4] sm:text-3xl lg:text-[30px] 2xl:text-[32px]">
          Reset Your Password
        </h1>
        <p className="font-secondary text-base leading-[24px] font-normal text-[#A5A5A5] sm:text-lg lg:text-[16px]">
          Enter your new password below
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:gap-[16px] lg:mb-[32px]">
        <div className="relative">
          <Input
            type={showNewPassword ? 'text' : 'password'}
            {...resetPasswordForm.register('newPassword')}
            placeholder="New Password"
            className="font-secondary w-full border border-[#3E3E3E] bg-transparent! px-4 py-3 pr-12 text-[#A5A5A5] sm:px-6 sm:py-3 lg:px-[24px] lg:py-[12px]"
            style={{
              WebkitBoxShadow: '0 0 0 1000px transparent inset !important',
              WebkitTextFillColor: '#A5A5A5 !important',
              backgroundColor: 'transparent !important',
            }}
          />
          <button
            type="button"
            onClick={() => setShowNewPassword(!showNewPassword)}
            className="font-secondary absolute top-1/2 right-3 -translate-y-1/2 text-[#A5A5A5] transition-colors hover:text-[#D4FF33]"
          >
            {showNewPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
          {resetPasswordForm.formState.errors.newPassword && (
            <p className="mt-1 text-sm text-red-500">
              {resetPasswordForm.formState.errors.newPassword.message}
            </p>
          )}
        </div>

        <div className="relative">
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            {...resetPasswordForm.register('confirmPassword')}
            placeholder="Confirm New Password"
            className="font-secondary w-full border border-[#3E3E3E] bg-transparent! px-4 py-3 pr-12 text-[#A5A5A5] sm:px-6 sm:py-3 lg:px-[24px] lg:py-[12px]"
            style={{
              WebkitBoxShadow: '0 0 0 1000px transparent inset !important',
              WebkitTextFillColor: '#A5A5A5 !important',
              backgroundColor: 'transparent !important',
            }}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="font-secondary absolute top-1/2 right-3 -translate-y-1/2 text-[#A5A5A5] transition-colors hover:text-[#D4FF33]"
          >
            {showConfirmPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
          {resetPasswordForm.formState.errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-500">
              {resetPasswordForm.formState.errors.confirmPassword.message}
            </p>
          )}
        </div>
      </div>

      <CustomButton
        type="submit"
        disabled={resetPasswordForm.formState.isSubmitting}
        className="font-secondary mb-6 w-full rounded-[24px] bg-[#D4FF33] px-4 py-3 text-base leading-[24px] font-medium text-black hover:bg-[#c4ef23] disabled:cursor-not-allowed disabled:opacity-50 sm:mb-8 sm:px-6 sm:py-4 lg:mb-[32px] lg:h-[38px] lg:px-[24px] lg:py-[16px] lg:text-[16px] 2xl:h-[48px]"
      >
        {resetPasswordForm.formState.isSubmitting
          ? 'Resetting Password...'
          : 'Reset Password'}
      </CustomButton>

      <div className="text-center">
        <div className="mb-4 flex items-center gap-3 sm:mb-[16px] sm:gap-[12px]">
          <span className="h-[0.5px] flex-1 bg-[#C9C9C9]"></span>
          <p className="font-secondary text-center text-sm leading-[24px] font-normal text-nowrap text-[#C9C9C9] sm:text-base lg:text-[16px]">
            Remember your password?
          </p>
          <span className="h-[0.5px] flex-1 bg-[#C9C9C9]"></span>
        </div>
        <Link
          href="/login"
          className="font-secondary block text-center text-sm leading-[24px] font-normal text-[#D4FF33] hover:underline sm:text-left sm:text-base lg:text-[16px]"
        >
          Back to Login
        </Link>
      </div>
    </form>
  );

  const renderSuccessStep = () => (
    <div className="font-secondary w-full text-center">
      <div className="mb-6 sm:mb-8 lg:mb-[32px]">
        <h1 className="font-secondary mb-4 text-2xl leading-normal font-bold text-[#F4F4F4] sm:text-3xl lg:text-[30px] 2xl:text-[32px]">
          Password Reset Successful!
        </h1>
        <p className="font-secondary text-base leading-[24px] font-normal text-[#A5A5A5] sm:text-lg lg:text-[16px]">
          Your password has been successfully reset. You will be redirected to
          the login page shortly.
        </p>
      </div>

      <div className="mb-6 sm:mb-8 lg:mb-[32px]">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4FF33]">
          <Check className="h-8 w-8 text-black" />
        </div>
      </div>

      <Link
        href="/login"
        className="font-secondary inline-block text-[#D4FF33] hover:underline"
      >
        Go to Login
      </Link>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'forgot-password':
        return renderForgotPasswordStep();
      case 'otp-verification':
        return (
          <OTPVerification
            credential={credential}
            credentialType={inputType}
            requestId={requestId}
            onBack={() => setCurrentStep('forgot-password')}
            customVerifyHandler={handleForgotPasswordVerification}
            hideSuccessPopup={true}
          />
        );
      case 'reset-password':
        return renderResetPasswordStep();
      case 'success':
        return renderSuccessStep();
      default:
        return renderForgotPasswordStep();
    }
  };

  return (
    <Wrapper
      screen="forgot-password"
      className="mt-0! flex w-full flex-col items-center justify-center lg:mt-[80px]"
    >
      {renderCurrentStep()}
    </Wrapper>
  );
};

export default ForgotPassword;
