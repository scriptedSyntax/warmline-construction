import { describe, expect, it } from "vitest";
import { estimateRequestSchema } from "@/lib/estimate-request";

const request = { name: "Samuel Ngonjo", phone: "0799 899 588", type: "residential", area: 240, storeys: 1, method: "eps", consent: true };
describe("quotation gate", () => {
  it("requires a name before releasing an estimate", () => { expect(estimateRequestSchema.safeParse({ ...request, name: "" }).success).toBe(false); });
  it("requires a phone before releasing an estimate", () => { expect(estimateRequestSchema.safeParse({ ...request, phone: "" }).success).toBe(false); });
  it("requires explicit contact and terms consent", () => { expect(estimateRequestSchema.safeParse({ ...request, consent: false }).success).toBe(false); });
  it("accepts name, phone and consent for a 240 sqm EPS estimate", () => { expect(estimateRequestSchema.safeParse(request).success).toBe(true); });
  it("rejects out-of-range area on the server as well as the slider", () => { expect(estimateRequestSchema.safeParse({ ...request, area: 501 }).success).toBe(false); });
});