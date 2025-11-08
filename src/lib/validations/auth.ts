import { z } from 'zod';

const phoneRegex = /^[+]?[\d\s\-\(\)]{10,15}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const loginSchema = z.object({
  emailOrPhone: z.string()
    .min(1, 'Email or phone is required')
    .refine(
      (value) => emailRegex.test(value) || phoneRegex.test(value),
      'Enter a valid email or phone number'
    ),
  password: z.string()
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password is too long'),
  rememberMe: z.boolean().optional()
});

export const signupSchema = z.object({
  firstName: z.string()
    .min(1, 'First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name is too long')
    .regex(/^[a-zA-Z\s]+$/, 'First name can only contain letters'),
  lastName: z.string()
    .min(1, 'Last name is required')
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name is too long')
    .regex(/^[a-zA-Z\s]+$/, 'Last name can only contain letters'),
  emailOrPhone: z.string()
    .min(1, 'Email or phone is required')
    .refine(
      (value) => emailRegex.test(value) || phoneRegex.test(value),
      'Enter a valid email or phone number'
    ),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password is too long')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  agreeToTerms: z.boolean()
    .refine((val) => val === true, 'You must agree to the terms and conditions'),
  agreeToMarketing: z.boolean()
    .refine((val) => val === true, 'You must agree to our privacy policy')
});

export const forgotPasswordSchema = z.object({
  emailOrPhone: z.string()
    .min(1, 'Email or phone is required')
    .refine(
      (value) => emailRegex.test(value) || phoneRegex.test(value),
      'Enter a valid email or phone number'
    )
});

export const otpVerificationSchema = z.object({
  otp: z.string()
    .min(6, 'OTP must be 6 digits')
    .max(6, 'OTP must be 6 digits')
    .regex(/^\d{6}$/, 'OTP must be exactly 6 digits')
});

export const resetPasswordSchema = z.object({
  newPassword: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password is too long')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number'),
  confirmPassword: z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type SignupFormData = z.infer<typeof signupSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type OtpVerificationFormData = z.infer<typeof otpVerificationSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
