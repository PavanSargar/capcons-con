'use client';

import React, { useState } from 'react';

import { PhoneNumberSelect } from '@/components/custom/phone-number-select';
import { Input } from '@/components/ui/input';

import { cn } from '@/lib/utils';

interface EmailPhoneInputProps {
  className?: string;
  value?: string;
  onChange?: (value: string, type: 'phone' | 'email') => void;
  placeholder?: string;
  disabled?: boolean;
}

const EmailPhoneInput = (props: EmailPhoneInputProps) => {
  const { className, value = '', onChange, placeholder, disabled } = props;

  const detectInputType = (value: string): 'initial' | 'phone' | 'email' => {
    if (value.length === 0) return 'initial';

    if (value.length === 1) {
      if (/\d/.test(value)) {
        return 'phone';
      } else if (/[a-zA-Z]/.test(value)) {
        return 'email';
      }
    }

    const startsWithLetter = /^[a-zA-Z]/.test(value);
    const startsWithDigit = /^\d/.test(value);

    if (startsWithLetter) {
      return 'email';
    } else if (startsWithDigit) {
      return 'phone';
    }

    return 'initial';
  };

  const currentType = detectInputType(value);
  const [lockedType, setLockedType] = useState<'initial' | 'phone' | 'email'>(
    'initial'
  );

  const validateInput = (value: string, type: 'phone' | 'email'): string => {
    if (type === 'phone') {
      // Allow only digits, spaces, hyphens, parentheses, and plus sign
      return value.replace(/[^\d\s\-\(\)\+]/g, '');
    } else if (type === 'email') {
      // Allow letters, numbers, dots, hyphens, underscores, and @ symbol
      return value.replace(/[^a-zA-Z0-9._@-]/g, '');
    }
    return value;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    
    if (newValue.length === 0) {
      setLockedType('initial');
      if (onChange) {
        onChange('', 'email');
      }
      return;
    }

    const detectedType = detectInputType(newValue);
    
    if (lockedType === 'initial' && newValue.length === 1) {
      setLockedType(detectedType);
    }

    let validatedValue = newValue;
    if (detectedType !== 'initial') {
      validatedValue = validateInput(newValue, detectedType);
    }
    
    if (validatedValue === newValue || validatedValue.length <= newValue.length) {
      if (onChange && detectedType !== 'initial') {
        onChange(validatedValue, detectedType);
      }
    }
  };

  const renderPrefixComponent = () => {
    switch (currentType) {
      case 'phone':
        return (
          <PhoneNumberSelect
            options={[
              { label: '91', value: 'IN' },
              { label: '1', value: 'US' },
            ]}
            placeholder="Select a country"
            className="border font-secondary border-[#3E3E3E] px-4 py-3 sm:px-6 sm:py-3 lg:px-[24px] lg:py-[12px]"
            defaultValue="IN"
          />
        );
      case 'email':
        return (
          <div className="font-secondary flex h-12 w-12 sm:h-9 sm:w-[60px] items-center justify-center rounded-[8px] border border-[#3E3E3E] bg-transparent px-3 py-3 sm:px-[12px] sm:py-[12px] text-sm sm:text-base lg:text-[16px] leading-[24px] text-[#A5A5A5]">
            @
          </div>
        );
      default:
        return null;
    }
  };

  const getInputPlaceholder = () => {
    if (placeholder) return placeholder;

    switch (currentType) {
      case 'phone':
        return 'Phone number';
      case 'email':
        return 'Email address';
      default:
        return 'Phone number or email';
    }
  };

  const getInputType = () => {
    switch (currentType) {
      case 'phone':
        return 'tel';
      case 'email':
        return 'email';
      default:
        return 'text';
    }
  };

  return (
    <div className={cn('flex items-center gap-3 sm:gap-[12px]', className)}>
      {renderPrefixComponent()}
      <Input
        type={getInputType()}
        value={value}
        onChange={handleInputChange}
        placeholder={getInputPlaceholder()}
        disabled={disabled}
        className="w-full border font-secondary border-[#3E3E3E] bg-transparent! px-4 py-3 sm:px-6 sm:py-3 lg:px-[24px] lg:py-[12px] text-[#A5A5A5]"
        style={{
          WebkitBoxShadow: '0 0 0 1000px transparent inset !important',
          WebkitTextFillColor: '#A5A5A5 !important',
          backgroundColor: 'transparent !important'
        }}
      />
    </div>
  );
};

export default EmailPhoneInput;
