'use client';

export const getTokenFromCookie = (name: string): string | null => {
  if (typeof document === 'undefined') return null;

  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
};


// only for local and stage as of now
export const clearClientTokens = (): void => {
  if (typeof document === 'undefined') return;

  document.cookie = 'user_id=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
};

export const getUserId = (): string | null => {
  return getTokenFromCookie('user_id');
};
