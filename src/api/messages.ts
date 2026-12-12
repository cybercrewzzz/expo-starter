import type { ApiErrorCode } from './errors';

/**
 * What the user reads for each error code. Messages come from codes, never from raw server text:
 * they can be translated and never show internals. Field errors (`ApiError.fields`) are shown
 * next to their fields instead.
 */
export const errorMessages: Record<ApiErrorCode, string> = {
  offline: 'You’re offline. We’ll try again when you’re back online.',
  timeout: 'This is taking too long. Please try again.',
  unauthorized: 'Please sign in again.',
  forbidden: 'Your account doesn’t have access to this.',
  not_found: 'We couldn’t find this.',
  validation: 'Please check the highlighted fields.',
  server: 'Something went wrong on our side. Please try again later.',
  bad_response: 'Something went wrong. Please update the app or try again later.',
  unknown: 'Something went wrong. Please try again.',
};
