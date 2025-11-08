import axiosClient from '../server-api-request';
import { API_ENDPOINTS } from '../config';
import {
  ForgotPasswordRequest,
  LoginRequest,
  ResetPasswordRequest,
  SignupRequest,
  SocialAuthRequest,
  VerifyRequest,
  ResendOtpRequest,
} from '../types';

const authApi = {
  login: async (data: LoginRequest) => {
    const formData = new FormData();
    formData.append('credential', String(data.credential));
    formData.append('password', data.password);
    formData.append('country_code', data.country_code);
    formData.append('circle_id', data.circle_id);

    console.log('formData: ', formData);

    const response = await axiosClient.post(
      API_ENDPOINTS.auth.login,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    console.log('login response: ', response);

    return response;
  },
  signup: async (data: SignupRequest) => {
    const formData = new FormData();
    formData.append('credential', String(data.credential));
    formData.append('password', data.password);
    formData.append('name', data.name);
    formData.append('country_code', data.country_code);
    formData.append('circle_id', data.circle_id);

    const response = await axiosClient.post(
      API_ENDPOINTS.auth.signup,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response;
  },
  logout: async () => {
    return axiosClient.post(API_ENDPOINTS.auth.logout);
  },
  refresh: async () => {
    return axiosClient.post(API_ENDPOINTS.auth.refresh);
  },

  verify: async (data: VerifyRequest) => {
    const formData = new FormData();
    formData.append('credential', data.credential);
    formData.append('code', data.code);
    formData.append('method', data.method);
    formData.append('request_id', data.request_id);
    formData.append('password_reset', data.password_reset || 'no');

    return axiosClient.post(API_ENDPOINTS.auth.verify, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  resendOtp: async (data: ResendOtpRequest) => {
    const formData = new FormData();  
    formData.append('request_id', data.request_id);
    formData.append('circle_id', data.circle_id);

    return axiosClient.post(API_ENDPOINTS.auth.resendOtp, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  forgotPassword: async (data: ForgotPasswordRequest) => {
    const formData = new FormData();
    formData.append('credential', data.credential);
    formData.append('country_code', data.country_code);
    formData.append('circle_id', data.circle_id);

    const response = await axiosClient.post(
      API_ENDPOINTS.auth.forgotPassword,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    console.log('forgot password response: ', response);
    return response;
  },

  resetPassword: async (data: ResetPasswordRequest) => {
    const formData = new FormData();
    formData.append('credential', data.credential);
    formData.append('new_password', data.new_password);

    const response = await axiosClient.post(
      API_ENDPOINTS.auth.resetPassword,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    console.log('reset password response: ', response);

    return response;
  },
  socialAuth: {
    google: async (data: SocialAuthRequest) => {
      return axiosClient.post(API_ENDPOINTS.auth.socialAuth.google, data);
    },
    apple: async (data: SocialAuthRequest) => {
      return axiosClient.post(API_ENDPOINTS.auth.socialAuth.apple, data);
    },
  },
};

export default authApi;
