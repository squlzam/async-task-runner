import { describe, it, expect } from "vitest";
import { wait } from "./wait";

describe("wait", () => {
  it("returns a Promise", () => {
    expect(wait(1)).toBeInstanceOf(Promise);
  });

  it("resolves after roughly the given time", async () => {
    const start = Date.now();
    await wait(100);
    expect(Date.now() - start).toBeGreaterThanOrEqual(95);
  });

  it("does not block other code while waiting", async () => {
    const order: string[] = [];
    const done = wait(50).then(() => order.push("waited"));
    order.push("ran first");
    await done;
    expect(order).toEqual(["ran first", "waited"]);
  });
});