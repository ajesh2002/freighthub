export const money = (n: number, digits = 0) =>
  '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const kg = (n: number) => `${Number(n).toLocaleString('en-US')} kg`;
