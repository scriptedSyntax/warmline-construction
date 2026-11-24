export type ProjectType = "residential" | "commercial" | "civil";
export type Method = "masonry" | "eps";

export interface EstimateInput {
  type: ProjectType;
  area: number; // total built area, sqm
  storeys: number;
  method: Method;
}

/** Ballpark Nairobi 2026 rates, KES per sqm, standard finishes (masonry). */
export const RATES: Record<ProjectType, { low: number; high: number }> = {
  residential: { low: 46000, high: 54000 },
  commercial: { low: 55000, high: 68000 },
  civil: { low: 3500, high: 5500 },
};

/** EPS panel system saves ~22% on cost and ~35% on duration. */
export const EPS_COST_FACTOR = 0.78;
export const EPS_TIME_FACTOR = 0.65;

export const AREA_LIMITS: Record<ProjectType, { min: number; max: number; step: number; hint: string }> = {
  residential: { min: 50, max: 500, step: 10, hint: "Typical 4-bed villa: 220–280 sqm" },
  commercial: { min: 50, max: 500, step: 10, hint: "Typical 2-storey office block: 300–450 sqm" },
  civil: { min: 100, max: 5000, step: 50, hint: "Paved area — 100 m of 6 m road ≈ 600 sqm" },
};

export const BREAKDOWN: Record<ProjectType, { label: string; pct: number }[]> = {
  residential: [
    { label: "Structure", pct: 42 },
    { label: "Finishes", pct: 28 },
    { label: "MEP", pct: 18 },
    { label: "Prelims", pct: 12 },
  ],
  commercial: [
    { label: "Structure", pct: 40 },
    { label: "Finishes", pct: 24 },
    { label: "MEP", pct: 24 },
    { label: "Prelims", pct: 12 },
  ],
  civil: [
    { label: "Earthworks", pct: 30 },
    { label: "Sub-base", pct: 32 },
    { label: "Paving", pct: 26 },
    { label: "Prelims", pct: 12 },
  ],
};

export function methodApplies(type: ProjectType) {
  return type !== "civil";
}

export function estimate(input: EstimateInput) {
  const { type, area, storeys } = input;
  const method = methodApplies(type) ? input.method : "masonry";
  const rate = RATES[type];
  const storeyCost = methodApplies(type) ? 1 + 0.04 * (Math.max(1, storeys) - 1) : 1;
  const costFactor = method === "eps" ? EPS_COST_FACTOR : 1;
  const low = area * rate.low * storeyCost * costFactor;
  const high = area * rate.high * storeyCost * costFactor;

  let months: number;
  if (type === "civil") {
    months = 2 + area / 1000;
  } else {
    const base = 4 + area / 48;
    const storeyTime = 1 + 0.12 * (Math.max(1, storeys) - 1);
    const typeTime = type === "commercial" ? 1.2 : 1;
    months = base * storeyTime * typeTime * (method === "eps" ? EPS_TIME_FACTOR : 1);
  }
  return { low, high, months: Math.max(1, Math.round(months)), method };
}

export function formatKes(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  return `${Math.round(n / 1000)}K`;
}
