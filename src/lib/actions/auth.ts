'use server';

import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { cookies } from 'next/headers';

import authApi from '@/lib/api/handlers/auth';
import {
  ActionResponse,
  ForgotPasswordRequest,
  LoginRequest,
  ResendOtpRequest,
  ResetPasswordRequest,
  SignupRequest,
  VerifyRequest,
} from '@/lib/api/types';
import { extractAxiosError } from '@/lib/utils/axios-error';

// todo: add reponse schema for all actions

export const loginAction = async (
  data: LoginRequest
): Promise<ActionResponse<any>> => {
  const cookie = await cookies();
  try {
    const response = await authApi.login(data);

    const isVerified = response?.data?.data?.is_verified;

    let accessToken = '';
    let refreshToken = '';

    if (process.env.NODE_ENV === 'development') {
      accessToken = response?.data?.data?.access_token;
      refreshToken = response?.data?.data?.refresh_token;
    } else {
      accessToken = cookie.get('access_token')?.value || '';
      refreshToken = cookie.get('refresh_token')?.value || '';
    }

    if (isVerified) {
      cookie.set('user_id', response?.data?.data?.user_id, {
        httpOnly: false,
        path: '/',
        secure: false,
      });

      if (accessToken) {
        cookie.set('accessToken', accessToken, {
          httpOnly: true,
          secure: true,
          sameSite: 'none',
          path: '/',
        });
      }

      if (refreshToken) {
        cookie.set('refreshToken', refreshToken, {
          httpOnly: true,
          secure: true,
          sameSite: 'none',
          path: '/',
        });
      }
    }

    console.log('login response: ', response);

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    const extractedError = extractAxiosError(
      error,
      'An unexpected error occurred during login'
    );

    return {
      success: false,
      error: extractedError,
    };
  }
};

export const signupAction = async (
  data: SignupRequest
): Promise<ActionResponse<any>> => {
  const cookie = await cookies();

  try {
    const response = await authApi.signup(data);
    console.log('signup response:', response?.data);

    cookie.set('user_id', response?.data?.user_id, {
      httpOnly: false,
      path: '/',
      secure: false,
    });

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    const extractedError = extractAxiosError(
      error,
      'An unexpected error occurred during signup'
    );

    return {
      success: false,
      error: extractedError,
    };
  }
};

export const logoutAction = async (): Promise<ActionResponse<any>> => {
  const cookie = await cookies();

  try {
    const response = await authApi.logout();
    cookie.delete('access_token');
    cookie.delete('refresh_token');

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    console.error('Logout error:', error);
    cookie.delete('access_token');
    cookie.delete('refresh_token');

    return {
      success: false,
      error: {
        message: 'An error occurred during logout',
        status: 500,
      },
    };
  }
};

export const refreshAction = async (): Promise<ActionResponse<any>> => {
  const cookie = await cookies();
  try {
    const response = await authApi.refresh();
    console.log('refresh response: ', response);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    const extractedError = extractAxiosError(
      error,
      'Failed to refresh authentication'
    );
    console.log('refresh error: ', extractedError);
    cookie.delete('access_token');
    cookie.delete('refresh_token');
    return {
      success: false,
      error: extractedError,
    };
  }
};

export const verifyAction = async (
  data: VerifyRequest
): Promise<ActionResponse<any>> => {
  const cookie = await cookies();
  try {
    const response = await authApi.verify(data);

    const setCookieHeader = response.headers['set-cookie'];
    let newPasswordResetToken = '';

    if (setCookieHeader && Array.isArray(setCookieHeader)) {
      const passwordResetCookie = setCookieHeader.find((cookieStr) =>
        cookieStr.startsWith('password_reset_token=')
      );

      if (passwordResetCookie) {
        const tokenMatch = passwordResetCookie.match(
          /password_reset_token=([^;]+)/
        );
        if (tokenMatch) {
          newPasswordResetToken = tokenMatch[1];
        }
      }
    }

    console.log('newPasswordResetToken: ', newPasswordResetToken);

    if (newPasswordResetToken) {
      cookie.set('password_reset_token', newPasswordResetToken, {
        httpOnly: true,
        path: '/',
        secure: true,
        sameSite: 'none',
      });
    }

    console.log('verify response: ', response);

    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    const extractedError = extractAxiosError(
      error,
      'An unexpected error occurred during verification'
    );

    return {
      success: false,
      error: extractedError,
    };
  }
};

export const resendOtpAction = async (
  data: ResendOtpRequest
): Promise<ActionResponse<any>> => {
  try {
    const response = await authApi.resendOtp(data);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    const extractedError = extractAxiosError(error, 'Failed to resend OTP');

    return {
      success: false,
      error: extractedError,
    };
  }
};

export const forgotPasswordAction = async (
  data: ForgotPasswordRequest
): Promise<ActionResponse<any>> => {
  try {
    const response = await authApi.forgotPassword(data);
    console.log('forgot password response: ', response);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    const extractedError = extractAxiosError(
      error,
      'Failed to process forgot password request'
    );

    return {
      success: false,
      error: extractedError,
    };
  }
};

export const resetPasswordAction = async (
  data: ResetPasswordRequest
): Promise<ActionResponse<any>> => {
  try {
    const response = await authApi.resetPassword(data);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    const extractedError = extractAxiosError(error, 'Failed to reset password');

    return {
      success: false,
      error: extractedError,
    };
  }
};
