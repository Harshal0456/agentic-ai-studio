import { describe, expect, test } from "bun:test";
import { DELIVERY } from "../src/lib/delivery";

describe("approved delivery commitments", () => {
  test("private server is ready within 48 hours", () => {
    expect(DELIVERY.serverReadyHours).toBe(48);
  });
  test("first automations go live within 3 weeks", () => {
    expect(DELIVERY.firstAutomationWeeks).toBe(3);
  });
});
