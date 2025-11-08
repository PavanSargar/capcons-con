export interface ApiResponse<T> {
  data: T;
  count?: number;
  message?: string;
  success?: boolean;
  status?: number;
}

export interface Blog {
  _id: string;
  slug: string;
  title: string;
  circle_id: string;
  content: string;
  author_name: string;
  author_desc: string;
  comments_enabled: boolean;
  publication_date: string;
  created_date: string;
  last_modified_date: string;
  banner_image: string;
  blog_status: number;
  is_featured: boolean;
  is_top_blog: boolean;
  is_highlight: boolean;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    imageURL: string;
  };
  categories: string[];
}

export interface Event {
  _id: string;
  banner_image: string;
  title: string;
  description: string;
  slug: string;
  agenda: AgendaApiItem[];
  organizer: string;
  schedule_time: string;
  end_time: string;
  address: EventApiAddress;
  speakers: EventSpeaker[];
  offer_price: number;
  price: number;
  currency: string;
  is_highlight: boolean;
  comments_enabled: boolean;
  mode: 'online' | 'offline';
  event_type: 'conference' | 'workshop' | 'masterclass' | 'meetup';
  seo: EventSeo;
}

export interface EventApiAddress {
  address?: string;
  state?: string;
  pincode?: string;
  city?: string;
  country?: string;
}

export interface AgendaApiItem {
  title: string;
  start_time: string;
  end_time: string;
}

export interface EventAddress {
  street?: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;
  venue?: string;
}

export interface EventSpeaker {
  id: string;
  name: string;
  profession: string;
  bio?: string;
  image?: string;
  social_links?: {
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
}

export interface Job {
  id: string;
  slug: string;
  title: string;
  location: string;
  jobType: string;
  workMode: string;
  jobTimings: {
    start: string;
    end: string;
    timezone: string;
  };
  description: string;
  category: string;
  postedAt: string;
  status: Array<{
    status: string;
    updatedAt: string;
  }>;
  publish_status: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export interface EventSeo {
  title: string;
  description: string;
  keywords: string[];
  imageURL: string;
}

export interface EventResponse {
  count: number;
  events: Event[];
  status: 'success' | 'error';
  message?: string;
}

export interface Speaker {
  id: number;
  name: string;
  profession: string;
  image?: string;
}

export interface AgendaItem {
  time: string;
  activity: string;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface Faq {
  id: string;
  category: string;
  question: string;
  answer: string;
  order: number;
  is_enabled: boolean;
}

export interface FaqCategory {
  slug: string;
  category: string;
  order: number;
  description: string;
}

export interface FaqCategoryResponse {
  categories: FaqCategory[];
}

export interface FaqResponse {
  data: Faq[];
  message?: string;
  count: number;
}

export interface BlogCategory {
  category: string;
  occurences: number;
}

export interface BlogCategoryResponse {
  count: string;
  data: BlogCategory[];
}

export interface LoginRequest {
  credential: string | number;
  password: string;
  country_code: string;
  circle_id: string;
}

export interface SignupRequest {
  credential: string | number;
  password: string;
  name: string;
  country_code: string;
  circle_id: string;
}

export interface VerifyRequest {
  credential: string;
  code: string;
  method: 'email' | 'phone';
  request_id: string;
  password_reset?: 'yes' | 'no';
}

export interface SocialAuthRequest {
  provider: 'google' | 'apple';
  circle_id: string;
  redirect_url?: string;
}

export interface SocialAuthResponse {
  success: boolean;
  redirect_url?: string;
  access_token?: string;
  refresh_token?: string;
  user?: any;
  message?: string;
}

export interface ForgotPasswordRequest {
  credential: string;
  country_code: string;
  circle_id: string;
}

export interface ResetPasswordRequest {
  credential: string;
  new_password: string;
}

export interface ResendOtpRequest {
  request_id: string;
  circle_id: string;
}



export interface ActionErrorResponse {
  success: false;
  error: {
    message: string;
    status: number;
    code?: string;
  };
}

export interface ActionSuccessResponse<T> {
  success: true;
  data: T;
}

export type ActionResponse<T> = ActionSuccessResponse<T> | ActionErrorResponse;