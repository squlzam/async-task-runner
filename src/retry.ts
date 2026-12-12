import { wait } from "./wait";

export async function retry<T>(
  fn: () => Promise<T>,
  attempts: number,
  delayMs = 0
): Promise<T> {
  let lastError: unknown;

  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn()// 1. await fn() and return its result
      
    } catch (error) {
        lastError = error
        if(i<attempts)
        {
            await wait(delayMs);
        }
    }
  }
  throw lastError;
}