'use client';

import React, { useState } from 'react';

import { useAuth } from '@/lib/auth-context';
import { type LoginFormData } from '@/lib/validations/auth';

import LoginInput from '../components/login-input';
import OTPVerification from '../components/otp-verification';
import Wrapper from '../components/wrapper';
import { LOCAL_STORAGE_KEYS } from '@/lib/config/local-storage-keys';

type Props = {};

const Login = (props: Props) => {
  const authContext = useAuth();
  const [showOTP, setShowOTP] = useState(false);
  const [requestId, setRequestId] = useState('');
  const [credential, setCredential] = useState('');
  const [credentialType, setCredentialType] = useState<'phone' | 'email'>(
    'phone'
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (data: LoginFormData) => {
    setIsLoading(true);
    const circleId = process.env.NEXT_PUBLIC_CIRCLE_ID as string;
    const credentialType = data.emailOrPhone.includes('@') ? 'email' : 'phone';

    const loginData = {
      credential: data.emailOrPhone,
      password: data.password,
      country_code: '91',
      circle_id: circleId,
    };

    const result = await authContext.login(loginData);

    if (result.error) {
      setError(result.error);
    }

    if (result.success) {
      if ('verified' in result && result.verified === false) {
        const responseRequestId = result.data?.data?.request_id;
        const responseUserId = result.data?.data?.user_id;
        const verificationId = responseRequestId || responseUserId || '';

        localStorage.setItem(
          LOCAL_STORAGE_KEYS.VERIFICATION_REQUEST_ID,
          verificationId
        );
        localStorage.setItem(
          LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL,
          data.emailOrPhone
        );
        localStorage.setItem(LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL_TYPE, credentialType);

        setRequestId(verificationId);
        setCredential(data.emailOrPhone);
        setCredentialType(credentialType);
        setShowOTP(true);
      }
    }
    setIsLoading(false);
  };

  const handleBackToLogin = () => {
    setShowOTP(false);
    setRequestId('');

    localStorage.removeItem(LOCAL_STORAGE_KEYS.VERIFICATION_REQUEST_ID);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.VERIFICATION_CREDENTIAL_TYPE);
  };

  return (
    <Wrapper screen="login" className="flex w-full items-center">
      <div className="w-full">
        {!showOTP ? (
          <>
            <div className="mb-6 sm:mb-8 lg:mb-[36px]">
              <h1 className="font-secondary text-left text-2xl font-bold text-[#F4F4F4] sm:text-3xl lg:text-[28px] 2xl:text-[32px]">
                Welcome back!
              </h1>
              <p className="font-secondary text-left text-base text-[#C9C9C9] sm:text-lg lg:text-[16px] 2xl:text-[20px]">
                Login with your account
              </p>
            </div>
            <LoginInput
              onLogin={handleLogin}
              isLoading={isLoading}
              error={error}
            />
          </>
        ) : (
          <OTPVerification
            credential={credential}
            credentialType={credentialType}
            requestId={requestId}
            onBack={handleBackToLogin}
          />
        )}
      </div>
    </Wrapper>
  );
};

export default Login;
