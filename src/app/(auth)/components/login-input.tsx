'use client';

import { zodResolver } from '@hookform/resolvers/zod';

import React from 'react';

import Link from 'next/link';

import { useForm } from 'react-hook-form';

import { CustomButton } from '@/components/custom';
import EmailPhoneInput from '@/components/custom/email-phone-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';

import { GTM_EVENTS, sendGTMEvent } from '@/lib/tracking';
import { cn } from '@/lib/utils';
import { type LoginFormData, loginSchema } from '@/lib/validations/auth';

interface LoginInputProps {
  className?: string;
  onLogin?: (data: LoginFormData) => void;
  isLoading?: boolean;
  error?: string;
}

const LoginInput = ({ className, onLogin, isLoading, error }: LoginInputProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      emailOrPhone: '',
      password: '',
      rememberMe: false,
    },
  });

  const emailPhone = watch('emailOrPhone');
  const rememberMe = watch('rememberMe');

  const handleEmailPhoneChange = (value: string, type: 'phone' | 'email') => {
    setValue('emailOrPhone', value, { shouldValidate: true });
  };

  const onSubmit = (data: LoginFormData) => {
    sendGTMEvent({
      event: GTM_EVENTS.AUTH.LOGIN_ATTEMPT,
      login_method: data.emailOrPhone.includes('@') ? 'email' : 'phone',
      has_email: data.emailOrPhone.includes('@'),
      has_password: data.password.length > 0,
      remember_me: data.rememberMe || false,
    });

    if (onLogin) {
      onLogin(data);
    }
  };

  const handleForgotPasswordClick = () => {
    sendGTMEvent({
      event: GTM_EVENTS.AUTH.FORGOT_PASSWORD,
      from_page: 'login',
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn('flex flex-col gap-[16px]', className)}
    >
      <div>
        <EmailPhoneInput
          onChange={handleEmailPhoneChange}
          placeholder="Phone number or email"
          value={emailPhone}
        />
        {errors.emailOrPhone && (
          <p className="mt-1 text-sm text-red-500">
            {errors.emailOrPhone.message}
          </p>
        )}
      </div>

      <div>
        <Input
          type="password"
          {...register('password')}
          placeholder="Password"
          className="w-full border border-[#3E3E3E] bg-transparent! px-4 py-3 text-[#A5A5A5] sm:px-6 sm:py-3 lg:px-[24px] lg:py-[12px]"
          style={{
            WebkitBoxShadow: '0 0 0 1000px transparent inset !important',
            WebkitTextFillColor: '#A5A5A5 !important',
            backgroundColor: 'transparent !important',
          }}
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-0">
        <label className="flex cursor-pointer items-center gap-2">
          <Checkbox
            checked={rememberMe}
            onCheckedChange={(checked) =>
              setValue('rememberMe', checked as boolean)
            }
            className="h-4 w-4 rounded border border-[#3E3E3E] bg-transparent! data-[state=checked]:border-[#D4FF33] data-[state=checked]:bg-[#D4FF33] lg:h-4! lg:w-4 2xl:h-5! 2xl:w-5!"
          />
          <span className="font-secondary text-sm text-[#A5A5A5]">
            Remember Me
          </span>
        </label>
        <Link
          href="/forgot-password"
          onClick={handleForgotPasswordClick}
          className="font-secondary text-sm text-[#D4FF33] hover:underline"
        >
          Forgot Password?
        </Link>
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}

      <CustomButton
        type="submit"
        variant="primary"
        disabled={isLoading || isSubmitting}
        isLoading={isLoading}
        className="font-secondary mt-6 w-full rounded-[24px] bg-[#D4FF33] py-3 font-medium text-black hover:bg-[#c4ef23] disabled:cursor-not-allowed disabled:opacity-50 sm:mt-8 sm:py-2 lg:mt-[50px] lg:h-[40px] lg:py-1 lg:text-[18px] 2xl:mt-[80px] 2xl:h-[48px]"
      >
        {isSubmitting ? 'Logging in...' : 'Login'}
      </CustomButton>

      <div className="text-center">
        <span className="font-secondary flex flex-col gap-1 text-sm text-[#A5A5A5] sm:flex-row">
          Don't have an account?
          <Link
            href="/signup"
            className="font-secondary text-[#D4FF33] hover:underline"
          >
            Sign Up here
          </Link>
        </span>
      </div>
    </form>
  );
};

export default LoginInput;
