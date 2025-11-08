import { GTM_EVENTS, type GTMEventKey } from './gtm-events';
import { sendGTMEvent as sendGTMEventNext } from '@next/third-parties/google';

export interface GTMEventData {
  event: GTMEventKey;
  dataLayerName?: string;
  [key: string]: any;
}

/**
 * Send event to Google Tag Manager
 *
 * @param eventData - Event data containing event key and additional parameters
 *
 * @example
 * // Basic usage
 * sendGTMEvent({ event: GTM_EVENTS.AUTH.LOGIN_ATTEMPT });
 *
 * @example
 * // With additional data
 * sendGTMEvent({
 *   event: GTM_EVENTS.CONTACT.FORM_SUBMIT,
 *   form_type: 'contact_us',
 *   user_type: 'new_visitor'
 * });
 */
export function sendGTMEvent(eventData: GTMEventData): void {
  try {
    if (typeof window !== 'undefined' && window.dataLayer) {
      sendGTMEventNext(eventData);
      if (process.env.NODE_ENV === 'development') {
        console.log('GTM Event Sent:', eventData);
      }
    } else {
      if (process.env.NODE_ENV === 'development') {
        console.warn('GTM not loaded. Event would be:', eventData);
      }
    }
  } catch (error) {
    console.error('Error sending GTM event:', error);
  }
}

export { GTM_EVENTS };
