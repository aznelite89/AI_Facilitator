// Total time budget per request, shared across all retry attempts.
export const GEMINI_TIMEOUT_MS = 20000

// Don't start another attempt with less time left than this.
export const GEMINI_MIN_ATTEMPT_MS = 5000

// One entry per retry.
export const GEMINI_RETRY_DELAYS_MS = [500, 1500]

// Temporary failures on Gemini's side. 429 is left out: quota errors outlast short retries.
export const GEMINI_RETRYABLE_STATUSES = new Set([500, 502, 503])
