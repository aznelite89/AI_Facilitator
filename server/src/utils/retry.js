import { setTimeout as sleep } from "node:timers/promises"

/**
 * Run `fn`, retrying once per entry in `delaysMs` while `shouldRetry(error, delayMs)` is true.
 * Rethrows the last error.
 */
export async function withRetry(fn, { delaysMs, shouldRetry }) {
  for (const delayMs of delaysMs) {
    try {
      return await fn()
    } catch (e) {
      if (!shouldRetry(e, delayMs)) throw e
      await sleep(delayMs)
    }
  }
  return fn()
}
