'use client';

import React, { useState } from 'react';

import { useAuth } from '@/lib/auth-context';
import { LOCAL_STORAGE_KEYS } from '@/lib/config/local-storage-keys';
import { type SignupFormData } from '@/lib/validations/auth';

import OTPVerification from '../components/otp-verification';
import SignupInput from '../components/signup-input';
import Wrapper from '../components/wrapper';

type Props = {};

type SignupStep = 'signup' | 'otp-verification';

const Signup = (props: Props) => {
  const [currentStep, setCurrentStep] = useState<SignupStep>('signup');
  const [credentialType, setCredentialType] = useState<'phone' | 'email'>(
    'email'
  );
  const [requestId, setRequestId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const authContext = useAuth();

  const handleSignup = async (data: SignupFormData) => {
    setIsLoading(true);
    setError('');

    const credentialType = data.emailOrPhone.includes('@') ? 'email' : 'phone';

    const signupData = {
      credential: data.emailOrPhone,
      password: data.password,
      name: `${data.firstName} ${data.lastName}`,
      country_code: '91',
      circle_id: process.env.NEXT_PUBLIC_CIRCLE_ID as string,
    };

    try {
      const response = await authContext.signup(signupData);

      if (response.success && response.data) {
        const responseRequestId = response.data.request_id;
        const responseUserId = response.data.user_id;
        const responseIsNewUser = response.data.is_new_user;

        const verificationId = responseRequestId || responseUserId;

        if (verificationId && responseUserId) {
          setRequestId(verificationId);
          setCredentialType(credentialType);

          localStorage.setItem(
            LOCAL_STORAGE_KEYS.VERIFICATION_REQUEST_ID,
            verificationId
          );
          localStorage.setItem(
            LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL,
            data.emailOrPhone
          );
          localStorage.setItem(
            LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL_TYPE,
            credentialType
          );

          localStorage.setItem(
            LOCAL_STORAGE_KEYS.USER_SIGNUP_DATA,
            JSON.stringify({
              request_id: verificationId,
              user_id: responseUserId,
              is_new_user: responseIsNewUser,
              credential: data.emailOrPhone,
              credentialType: credentialType,
            })
          );

          if (responseIsNewUser) {
            localStorage.setItem(LOCAL_STORAGE_KEYS.START_ONBOARDING, 'true');
          }

          setCurrentStep('otp-verification');
        } else {
          setError(response.error || 'Signup failed. Please try again.');
        }
      } else {
        setError(response.error || 'Signup failed. Please try again.');
      }
    } catch (error) {
      console.error('Signup error:', error);
      setError('An error occurred during signup. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setCurrentStep('signup');
    setError('');

    // Clean up verification data from  when going back
    localStorage.removeItem(LOCAL_STORAGE_KEYS.VERIFICATION_REQUEST_ID);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL_TYPE);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'signup':
        return (
          <div className="w-full">
            <div className="mb-6 sm:mb-8 lg:mb-[36px]">
              <h1 className="font-secondary text-left text-2xl font-bold text-[#F4F4F4] sm:text-3xl lg:text-[28px] 2xl:text-[32px]">
                Sign Up
              </h1>
              <p className="font-secondary text-left text-base text-[#C9C9C9] sm:text-lg lg:text-[16px] 2xl:text-[20px]">
                Not a member?{' '}
                <span className="text-[#D4FF33]">
                  Start a 14 day free trial
                </span>
              </p>
            </div>

            <SignupInput
              onSignup={handleSignup}
              isLoading={isLoading}
              error={error}
            />
          </div>
        );

      case 'otp-verification':
        return (
          <OTPVerification
            credential={requestId}
            credentialType={credentialType}
            requestId={requestId}
            onBack={handleBack}
          />
        );

      default:
        return null;
    }
  };

  return (
    <Wrapper screen="signup" className="w-full">
      {renderCurrentStep()}
    </Wrapper>
  );
};

export default Signup;
