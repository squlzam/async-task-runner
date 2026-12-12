import { describe, it, expect } from "vitest";
import { retry } from "./retry";

describe("retry", () => {
  it("returns the result when the first try works", async () => {
    const result = await retry(async () => "ok", 3);
    expect(result).toBe("ok");
  });

  it("tries again after a failure and then succeeds", async () => {
    let calls = 0;
    const flaky = async () => {
      calls++;
      if (calls < 3) throw new Error("temporary failure");
      return "worked";
    };
    expect(await retry(flaky, 5)).toBe("worked");
    expect(calls).toBe(3);
  });

  it("throws the last error when every try fails", async () => {
    let calls = 0;
    const alwaysFails = async () => {
      calls++;
      throw new Error(`fail ${calls}`);
    };
    await expect(retry(alwaysFails, 3)).rejects.toThrow("fail 3");
    expect(calls).toBe(3);
  });

  it("waits between tries", async () => {
    let calls = 0;
    const flaky = async () => {
      calls++;
      if (calls < 2) throw new Error("not yet");
      return "done";
    };
    const start = Date.now();
    await retry(flaky, 3, 100);
    expect(Date.now() - start).toBeGreaterThanOrEqual(95);
  });
});