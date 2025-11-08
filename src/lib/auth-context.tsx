'use client';

import { createContext, useContext, useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import {
  forgotPasswordAction,
  loginAction,
  logoutAction,
  refreshAction,
  resetPasswordAction,
  signupAction,
  verifyAction,
} from '@/lib/actions/auth';

import { useGetUser } from './api/handlers/social/user/user.hooks';
import {
  ForgotPasswordRequest,
  LoginRequest,
  ResetPasswordRequest,
  SignupRequest,
  VerifyRequest,
} from './api/types';
import { LOCAL_STORAGE_KEYS } from './config/local-storage-keys';
import { clearClientTokens, getUserId } from './cookies';

export type UserState = 'not_logged_in' | 'logged_in';

interface Circle {
  id: string;
  name: string;
}

interface AuthContextType {
  userState: UserState;
  isLoggedIn: boolean;
  isInitialized: boolean;
  circle: Circle | null;
  showVerifySuccessPopup: boolean;
  shouldStartOnboarding: boolean;
  setUserState: (state: UserState) => void;
  setCircle: (circle: Circle | null) => void;
  setShowVerifySuccessPopup: (show: boolean) => void;
  setShouldStartOnboarding: (should: boolean) => void;
  login: (data: LoginRequest) => Promise<{
    success: boolean;
    data?: any;
    error?: string;
    verified?: boolean;
  }>;
  logout: () => void;
  enterCircle: (circle: Circle) => void;
  leaveCircle: () => void;
  circleState: 'in_circle' | 'not_in_circle' | null;
  signup: (
    data: SignupRequest
  ) => Promise<{ success: boolean; data?: any; error?: string }>;
  verifyUser: (
    data: VerifyRequest
  ) => Promise<{ success: boolean; data?: any; error?: string }>;
  refresh: () => Promise<{ success: boolean; data?: any; error?: string }>;
  forgotPassword: (
    data: ForgotPasswordRequest
  ) => Promise<{ success: boolean; data?: any; error?: string }>;
  resetPassword: (
    data: ResetPasswordRequest
  ) => Promise<{ success: boolean; data?: any; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [userState, setUserState] = useState<UserState>('not_logged_in');
  const [circle, setCircle] = useState<Circle | null>(null);
  const [circleState, setCircleState] = useState<
    'in_circle' | 'not_in_circle' | null
  >(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [showVerifySuccessPopup, setShowVerifySuccessPopup] = useState(false);
  const [shouldStartOnboarding, setShouldStartOnboarding] = useState(false);
  const router = useRouter();

  async function checkAuthState() {
    if (typeof window !== 'undefined') {
      if (getUserId()) {
        setUserState('logged_in');
      } else {
        const response = await refreshAction();
        if (response.success) {
          setUserState('logged_in');
        } else {
          setUserState('not_logged_in');
          clearClientTokens();
          localStorage.clear();
        }
        setUserState('not_logged_in');
      }
      setIsInitialized(true);
    }
  }

  const { data: user } = useGetUser({
    enabled: userState === 'logged_in',
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.USER_DATA, JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    checkAuthState();
  }, []);

  const isLoggedIn = userState === 'logged_in';

  const login = async (data: LoginRequest) => {
    try {
      const response = await loginAction(data);

      if (response.success) {
        const isVerified = response.data?.data?.is_verified;

        if (isVerified && getUserId()) {
          setUserState('logged_in');
          router.push('/');
          return { success: true, data: response.data, verified: true };
        } else if (!isVerified) {
          return { success: true, data: response.data, verified: false };
        } else {
          return { success: false, error: 'Login failed - no valid tokens' };
        }
      } else {
        console.error('Login failed:', response.error.message);
        return { success: false, error: response.error.message };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed' };
    }
  };

  const signup = async (data: SignupRequest) => {
    try {
      const response = await signupAction(data);
      if (response.success) {
        return { success: true, data: response.data };
      } else {
        return { success: false, error: response.error.message };
      }
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: 'Signup failed' };
    }
  };

  const logout = async () => {
    await logoutAction();
    window.location.reload();
    router.push('/');
    clearClientTokens();
    localStorage.clear();
    setUserState('not_logged_in');
    setCircle(null);
    setCircleState('not_in_circle');
    setShouldStartOnboarding(false);
  };

  const refresh = async () => {
    try {
      const response = await refreshAction();
      if (response.success) {
        return { success: true, data: response.data };
      } else {
        return { success: false, error: response.error.message };
      }
    } catch (error) {
      console.error('Refresh error:', error);
      return { success: false, error: 'Refresh failed' };
    }
  };

  const verifyUser = async (data: VerifyRequest) => {
    try {
      const response = await verifyAction(data);
      console.log('verify response: ', response);

      if (response.success) {
        setShowVerifySuccessPopup(true);

        // Check if this is a new user signup
        const userSignupData = localStorage.getItem(
          LOCAL_STORAGE_KEYS.USER_SIGNUP_DATA
        );
        if (userSignupData) {
          const parsedData = JSON.parse(userSignupData);
          if (parsedData.is_new_user) {
            // Set onboarding flag for new users after successful verification
            setShouldStartOnboarding(true);
            localStorage.setItem(LOCAL_STORAGE_KEYS.START_ONBOARDING, 'true');
          }
        }

        setTimeout(() => {
          setUserState('logged_in');
        }, 100);

        return { success: true, data: response.data };
      } else {
        return { success: false, error: response.error.message };
      }
    } catch (error) {
      console.error('Verify error:', error);
      return { success: false, error: 'Verification failed' };
    }
  };

  const forgotPassword = async (data: ForgotPasswordRequest) => {
    try {
      const response = await forgotPasswordAction(data);
      if (response.success) {
        return { success: true, data: response.data };
      } else {
        return { success: false, error: response.error.message };
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      return { success: false, error: 'Forgot password failed' };
    }
  };

  const resetPassword = async (data: ResetPasswordRequest) => {
    try {
      const response = await resetPasswordAction(data);
      if (response.success) {
        return { success: true, data: response.data };
      } else {
        return { success: false, error: response.error.message };
      }
    } catch (error) {
      console.error('Reset password error:', error);
      return { success: false, error: 'Reset password failed' };
    }
  };

  const enterCircle = (newCircle: Circle) => {
    setCircle(newCircle);
    setCircleState('in_circle');
  };

  const leaveCircle = () => {
    setCircle(null);
    setCircleState('not_in_circle');
  };

  return (
    <AuthContext.Provider
      value={{
        userState,
        isLoggedIn,
        isInitialized,
        circle,
        showVerifySuccessPopup,
        shouldStartOnboarding,
        setUserState,
        setCircle,
        setShowVerifySuccessPopup,
        setShouldStartOnboarding,
        login,
        logout,
        enterCircle,
        leaveCircle,
        circleState,
        signup,
        verifyUser,
        refresh,
        forgotPassword,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
