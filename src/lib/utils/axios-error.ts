import { isAxiosError } from 'axios';

export interface ExtractedError {
  message: string;
  status: number;
  code?: string;
}

export const extractAxiosError = (
  error: any,
  defaultMessage: string = 'An unexpected error occurred'
): ExtractedError => {
  if (error && isAxiosError(error)) {
    const errorData = error.response?.data;
    const status = error.response?.status || 500;

    let errorMessage = defaultMessage;

    if (errorData?.message) {
      errorMessage = errorData.message;
    } else if (errorData?.error?.message) {
      errorMessage = errorData.error.message;
    } else if (errorData?.data?.message) {
      errorMessage = errorData.data.message;
    } else if (typeof errorData === 'string') {
      errorMessage = errorData;
    } else if (error.message) {
      errorMessage = error.message;
    }

    return {
      message: errorMessage,
      status,
      code: errorData?.code || errorData?.error?.code,
    };
  }

  console.error('Non-axios error:', error);

  return {
    message: error?.message || defaultMessage,
    status: 500,
  };
};
