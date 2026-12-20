// SFC-114。メーカー公表の最大噴霧量から計算し、表示時までmLで保持する。
export const mistRates = { "50Hz": 117, "60Hz": 167 } as const;
export type Frequency = keyof typeof mistRates;
export const frequencies = Object.keys(mistRates) as Frequency[];
export const tankLitres = 56;

export function waterForDay(frequency: Frequency, minutes: number, units: number) {
  const perUnit = mistRates[frequency] * minutes;
  const total = perUnit * units;
  const extra = Math.max(0, perUnit - tankLitres * 1000) * units;
  return {
    frequency,
    perUnit: perUnit / 1000,
    total: total / 1000,
    extra: extra / 1000,
  };
}
