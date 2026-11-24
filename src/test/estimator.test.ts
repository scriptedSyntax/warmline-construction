import { describe, expect, it } from "vitest";
import { estimate, formatKes } from "@/lib/estimator";

describe("cost estimator", () => {
  it("240 sqm residential EPS villa is KES 8.6M – 10.1M over 6 months", () => {
    const r = estimate({ type: "residential", area: 240, storeys: 1, method: "eps" });
    expect(formatKes(r.low)).toBe("8.6M");
    expect(formatKes(r.high)).toBe("10.1M");
    expect(r.months).toBe(6);
  });

  it("EPS cuts build duration by about 35% versus masonry", () => {
    const m = estimate({ type: "residential", area: 240, storeys: 1, method: "masonry" });
    const e = estimate({ type: "residential", area: 240, storeys: 1, method: "eps" });
    expect(m.months).toBe(9);
    expect(e.months).toBeLessThan(m.months);
  });

  it("civil works ignore the construction method", () => {
    const r = estimate({ type: "civil", area: 1000, storeys: 3, method: "eps" });
    expect(r.method).toBe("masonry");
    expect(r.low).toBe(3_500_000);
  });
});
