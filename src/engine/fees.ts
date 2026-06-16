export interface FeeConfig {
  commission: number;
  secFeeBps: number;
  tafPerShare: number;
}

export const zeroFeeConfig: FeeConfig = {
  commission: 0,
  secFeeBps: 0,
  tafPerShare: 0
};

export function calculateFees(notional: number, quantity: number, config = zeroFeeConfig) {
  return round(config.commission + notional * (config.secFeeBps / 10000) + quantity * config.tafPerShare);
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}
