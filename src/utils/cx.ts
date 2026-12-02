/** Joins truthy class names. */
export const cx = (...v: Array<string | false | null | undefined | 0>) => v.filter(Boolean).join(' ');
