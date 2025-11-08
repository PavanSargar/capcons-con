export const GTM_EVENTS = {
  AUTH: {
    LOGIN_ATTEMPT: 'auth_login_attempt',
    LOGIN_SUCCESS: 'auth_login_success',
    SIGNUP_ATTEMPT: 'auth_signup_attempt',
    SIGNUP_SUCCESS: 'auth_signup_success',
    LOGOUT: 'auth_logout',
    FORGOT_PASSWORD: 'auth_forgot_password',
  },

  NAVIGATION: {
    HEADER_LOGO_CLICK: 'nav_header_logo_click',
    MENU_ITEM_CLICK: 'nav_menu_item_click',
    FOOTER_LINK_CLICK: 'nav_footer_link_click',
    CTA_BUTTON_CLICK: 'nav_cta_button_click',
    BREADCRUMB_CLICK: 'nav_breadcrumb_click',
    LOGIN_CLICK: 'nav_login_click',
    SIGNUP_CLICK: 'nav_signup_click',
    LANDING_VIEW_FEATURE: 'landing_view_feature',
    LANDING_START_YOUR_FREE_TRIAL_CLICK: 'landing_start_your_free_trial_click',
    LANDING_SHOP_TOGETHER_NOW_CLICK: 'landing_shop_together_now_click',
    MEDIA_COVERAGE_SEE_NEWS_AND_PRESS_CLICK: 'media_coverage_see_news_and_press_click',
  },

  ENGAGEMENT: {
    BLOG_READ: 'content_blog_read',
    BLOG_SHARE: 'content_blog_share',
  },

  //
  CONTACT: {
    FORM_SUBMIT: 'contact_form_submit',
    FORM_SUBMIT_SUCCESS: 'contact_form_submit_success',
  },

  EVENTS: {
    EVENT_VIEW: 'events_event_view',
    EVENT_REGISTER: 'events_event_register',
    EVENT_SHARE: 'events_event_share',
    UPCOMING_EVENTS_VIEW: 'events_upcoming_view',
  },

  CAREER: {
    JOB_VIEW: 'career_job_view',
    JOB_APPLY: 'career_job_apply',
    CAREER_PAGE_VIEW: 'career_page_view',
  },

  // blog, 
  SEARCH: {
    SEARCH_QUERY: 'search_query',
  },

  //footer
  SOCIAL: {
    SHARE_FACEBOOK: 'social_share_facebook',
    SHARE_TWITTER: 'social_share_twitter',
    SHARE_LINKEDIN: 'social_share_linkedin',
    SHARE_INSTAGRAM: 'social_share_instagram',
    FOLLOW_SOCIAL: 'social_follow',
  },

  //cta
  SUBSCRIPTION: {
    NEWSLETTER_SUBSCRIBE: 'subscription_newsletter_subscribe',
    NEWSLETTER_UNSUBSCRIBE: 'subscription_newsletter_unsubscribe',
    // NOTIFICATION_ENABLE: 'subscription_notification_enable',
    // NOTIFICATION_DISABLE: 'subscription_notification_disable',
  },

  // App download tracking
  APP: {
    PLAY_STORE_CLICK: 'app_play_store_click',
    APP_STORE_CLICK: 'app_app_store_click',
  },

  // CTA and hero actions
  CTA: {
    HERO_CREATE_CIRCLE: 'cta_hero_create_circle',
    HERO_REGISTER: 'cta_hero_register',
    BANNER_REGISTER: 'cta_banner_register',
    COPY_LINK: 'cta_copy_link',
  },

  // Feature page tracking
  FEATURE: {
    HERO_START_NOW: 'feature_hero_start_now',
    MAGIC_REACH_LEARN_MORE: 'feature_magic_reach_learn_more',
    ACCORDION_OPEN: 'feature_accordion_open',
    TAB_CLICK: 'feature_tab_click',
    MOBILE_KNOW_MORE: 'feature_mobile_know_more',
    CAROUSEL_INTERACTION: 'feature_carousel_interaction',
  },


} as any;

export type GTMEventKey =
  (typeof GTM_EVENTS)[keyof typeof GTM_EVENTS][keyof (typeof GTM_EVENTS)[keyof typeof GTM_EVENTS]];
