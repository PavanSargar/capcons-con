import { useQuery, UseQueryOptions } from '@tanstack/react-query';

import userApi from '.';
import queryKeys from '../../../query-keys';
import {
  IInterestResponse,
  Interest,
  IUser,
  IUserResponse,
} from './user.types';
import { formattedInterests } from './user.utils';

export const useGetInterests = (params?: {
  page?: number;
  length?: number;
}) => {
  return useQuery<
    IInterestResponse,
    Error,
    {
      interests: { parent_slug: string; interests: Interest[] }[];
    }
  >({
    queryKey: [queryKeys.user.onboarding.interests, params],
    queryFn: () => userApi.getInterests(params),
    select: (data) => ({
      interests: formattedInterests(data.interests) as {
        parent_slug: string;
        interests: Interest[];
      }[],
    }),
  });
};

export const useGetUser = ({ enabled }: { enabled: boolean }) => {
  return useQuery<IUserResponse, Error, IUser>({
    queryKey: [queryKeys.user.me],
    queryFn: () => userApi.getUser(),
    select: (data) => data.data,
    enabled,
  });
};
