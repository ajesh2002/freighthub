/** Sell price for a cost at a margin %, rounded up to the next $5. */
export const sellFromMargin = (cost: number, marginPct: number) => Math.ceil(cost / (1 - marginPct / 100) / 5) * 5;
/** Margin % (1 decimal) for a cost and sell price, or null when sell <= cost. */
export const marginFromSell = (cost: number, sell: number) =>
  sell > cost ? Math.round(((sell - cost) / sell) * 1000) / 10 : null;
export const clampMargin = (m: number, min = 0, max = 40) => Math.min(max, Math.max(min, Math.round(m * 10) / 10));
