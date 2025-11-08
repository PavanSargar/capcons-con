'use client';

import { zodResolver } from '@hookform/resolvers/zod';

import React, { useState } from 'react';

import Link from 'next/link';

import { useForm } from 'react-hook-form';

import { CustomButton } from '@/components/custom';
import { PhoneNumberSelect } from '@/components/custom/phone-number-select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';

import { cn } from '@/lib/utils';
import { type SignupFormData, signupSchema } from '@/lib/validations/auth';

interface SignupInputProps {
  className?: string;
  onSignup?: (data: SignupFormData) => void;
  isLoading?: boolean;
  error?: string;
}

const SignupInput: React.FC<SignupInputProps> = ({
  className,
  onSignup,
  isLoading = false,
  error,
}) => {
  const [inputType, setInputType] = useState<'initial' | 'phone' | 'email'>(
    'initial'
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      emailOrPhone: '',
      password: '',
      agreeToTerms: false,
      agreeToMarketing: false,
    },
  });

  const watchedValues = watch();
  const { emailOrPhone, agreeToTerms, agreeToMarketing } = watchedValues;

  const detectInputType = (value: string): 'initial' | 'phone' | 'email' => {
    if (value.length === 0) return 'initial';

    const hasAtSymbol = value.includes('@');
    const looksLikeEmail = /^[a-zA-Z][a-zA-Z0-9._-]*(@[a-zA-Z0-9.-]*)?$/.test(
      value
    );
    const startsWithNumber = /^\d/.test(value);
    const hasOnlyNumbersAndSpaces = /^[\d\s+()-]*$/.test(value);

    if (hasAtSymbol || looksLikeEmail) {
      return 'email';
    } else if (startsWithNumber || hasOnlyNumbersAndSpaces) {
      return 'phone';
    }

    return 'email';
  };

  const validateInput = (value: string, type: 'phone' | 'email'): string => {
    if (type === 'phone') {
      return value.replace(/[^\d\s\-\(\)\+]/g, '');
    } else if (type === 'email') {
      return value.replace(/[^a-zA-Z0-9._@-]/g, '');
    }
    return value;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const detectedType = detectInputType(value);

    let validatedValue = value;
    if (detectedType !== 'initial') {
      validatedValue = validateInput(value, detectedType);
    }

    setInputType(detectedType);
    setValue('emailOrPhone', validatedValue, { shouldValidate: true });
  };

  const onSubmit = (data: SignupFormData) => {
    if (onSignup) {
      onSignup(data);
    }
  };

  const renderPrefixComponent = () => {
    switch (inputType) {
      case 'phone':
        return (
          <PhoneNumberSelect
            options={[
              { label: '91', value: 'IN' },
              { label: '1', value: 'US' },
            ]}
            placeholder="Select a country"
            className="border border-[#3E3E3E] px-[24px] py-[12px]"
            defaultValue="IN"
          />
        );
      case 'email':
        return (
          <div className="flex h-9 w-[60px] items-center justify-center rounded-[8px] border border-[#3E3E3E] bg-transparent px-[12px] py-[12px] text-[16px] leading-[24px] text-[#A5A5A5]">
            @
          </div>
        );
      default:
        return null;
    }
  };

  const getInputPlaceholder = () => {
    switch (inputType) {
      case 'phone':
        return 'Phone number';
      case 'email':
        return 'Email address';
      default:
        return 'Email or Mobile';
    }
  };

  const getInputType = () => {
    switch (inputType) {
      case 'phone':
        return 'tel';
      case 'email':
        return 'email';
      default:
        return 'text';
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn('flex flex-col gap-[16px]', className)}
    >
      <div>
        <Input
          type="text"
          {...register('firstName')}
          placeholder="First Name"
          className="w-full border border-[#3E3E3E] bg-transparent! px-4 py-3 text-[#A5A5A5] sm:px-6 sm:py-3 lg:px-[24px] lg:py-[12px]"
        />
        {errors.firstName && (
          <p className="mt-1 text-sm text-red-500">
            {errors.firstName.message}
          </p>
        )}
      </div>

      <div>
        <Input
          type="text"
          {...register('lastName')}
          placeholder="Last Name"
          className="w-full border border-[#3E3E3E] bg-transparent! px-4 py-3 text-[#A5A5A5] sm:px-6 sm:py-3 lg:px-[24px] lg:py-[12px]"
        />
        {errors.lastName && (
          <p className="mt-1 text-sm text-red-500">{errors.lastName.message}</p>
        )}
      </div>

      <div>
        <div className="flex items-center gap-[12px]">
          {renderPrefixComponent()}
          <Input
            type={getInputType()}
            value={emailOrPhone}
            onChange={handleInputChange}
            placeholder={getInputPlaceholder()}
            className="w-full border border-[#3E3E3E] bg-transparent! px-4 py-3 text-[#A5A5A5] sm:px-6 sm:py-3 lg:px-[24px] lg:py-[12px]"
          />
        </div>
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
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <label className="flex cursor-pointer items-start gap-2">
            <Checkbox
              checked={agreeToTerms}
              onCheckedChange={(checked) =>
                setValue('agreeToTerms', checked as boolean)
              }
              className="h-4 w-4 rounded border border-[#3E3E3E] bg-transparent! data-[state=checked]:border-[#D4FF33] data-[state=checked]:bg-[#D4FF33] lg:h-4! lg:w-4 2xl:h-5! 2xl:w-5!"
            />
            <span className="font-secondary text-xs text-[#F5F5F5] sm:text-sm lg:text-sm lg:leading-5 2xl:text-base">
              By submitting this form, you agree to receive recurring automated
              promotional and personalized marketing text messages (e.g. cart
              reminders) from us at the cell number used when signing up.
              Consent is not a condition of any purchase. Reply HELP for help
              and STOP to cancel. Msg frequency varies.
            </span>
          </label>
          {errors.agreeToTerms && (
            <p className="mt-1 text-sm text-red-500">
              {errors.agreeToTerms.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-2">
            <Checkbox
              checked={agreeToMarketing}
              onCheckedChange={(checked) =>
                setValue('agreeToMarketing', checked as boolean)
              }
              className="h-4 w-4 rounded border border-[#3E3E3E] bg-transparent! data-[state=checked]:border-[#D4FF33] data-[state=checked]:bg-[#D4FF33] lg:h-4! lg:w-4 2xl:h-5! 2xl:w-5!"
            />
            <span className="font-secondary text-xs text-[#F5F5F5] sm:text-sm lg:text-sm 2xl:text-base">
              By signing up you agree to our{' '}
              <Link
                href="/terms"
                className="font-secondary text-[#D4FF33] hover:underline"
              >
                Terms
              </Link>
              ,{' '}
              <Link
                href="/privacy-policy"
                className="font-secondary text-[#D4FF33] hover:underline"
              >
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link
                href="/cookies-policy"
                className="font-secondary text-[#D4FF33] hover:underline"
              >
                Cookies Policy
              </Link>
              .
            </span>
          </label>
          {errors.agreeToMarketing && (
            <p className="mt-1 text-sm text-red-500">
              {errors.agreeToMarketing.message}
            </p>
          )}
        </div>
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}

      <div className="mt-2">
        <CustomButton
          type="submit"
          disabled={isLoading || isSubmitting}
          isLoading={isLoading || isSubmitting}
          className="font-secondary mt-2 w-full rounded-[24px] bg-[#D4FF33] py-3 font-medium text-black hover:bg-[#c4ef23] disabled:cursor-not-allowed disabled:opacity-50 sm:mt-2 sm:py-2 lg:h-[40px] lg:py-1 lg:text-[18px] 2xl:h-[48px]"
        >
          {isLoading || isSubmitting ? 'Signing Up...' : 'Sign Up'}
        </CustomButton>

        <div className="mt-4 text-center sm:text-left">
          <span className="font-secondary text-sm text-[#F4F4F4]">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-secondary text-[#D4FF33] hover:underline"
            >
              Login here
            </Link>
          </span>
        </div>
      </div>
    </form>
  );
};

export default SignupInput;
