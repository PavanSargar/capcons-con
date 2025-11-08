export interface IUser {
  _id: string;
  name: string;
  user_name: string;
  pfp_url: string;
  cover_url: string;
  story: string;
  description: string;
  category: string;
  designation: string;
  business_url: string;
  youtube: string;
  instagram: string;
  xlink: string;
  education: {
    degree_name: string;
    university_name: string;
    start_year: number;
    end_year: number;
  };
  experience: {
    company: string;
    company_role: string;
    start_year: number;
    end_year: number;
    is_current: boolean;
  };
  friend_count: number;
  circle_count: number;
  invitation_count: number;
}

export interface IUserResponse {
  data: IUser;
  message: string;
  userId: string;
}

export interface Interest {
  _id: string;
  name: string;
  slug: string;
  parent_slug: string;
  type: string;
}

export interface IInterestResponse {
  interests: Interest[];
  total: number;
}
