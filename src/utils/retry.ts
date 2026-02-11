// src/utils/retry.ts

/**
 * Generic retry logic.
 *
 * @param operation The async operation to retry
 * @param retries Number of retries (e.g. 2 means try once + 2 retries = 3 attempts total)
 * @param delayMs Base delay in milliseconds (default 1000)
 * @param backoff Exponential backoff factor (default 2)
 */

interface RetryOptions {
    retries: number;
    delayMs: number;
    backoff: number;
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function retryWithBackoff<T>(
    operation: () => Promise<T>,
    options: RetryOptions = { retries: 2, delayMs: 1000, backoff: 2.0 }
): Promise<T> {
    let attempt = 0;
    while (true) {
        try {
            return await operation();
        } catch (error) {
            if (attempt >= options.retries) {
                throw error;
            }
            attempt++;
            const currentDelay = options.delayMs * Math.pow(options.backoff, attempt - 1);
            // Console log for visibility (optional enhancement)
            console.log(`Retry attempt ${attempt}, waiting ${currentDelay}ms...: ${error instanceof Error ? error.message : "Error"}`);
            await sleep(currentDelay);
        }
    }
}
