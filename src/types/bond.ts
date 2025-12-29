// Bond and Fixed Income Types

export interface Bond {
  id: string;
  isin: string;
  cusip?: string;
  name: string;
  issuer: string;
  coupon: number;
  maturity: Date;
  currency: string;
  faceValue: number;
  rating?: string;
  sector?: string;
}

export interface BondQuote {
  bondId: string;
  bid: number;
  ask: number;
  bidSize: number;
  askSize: number;
  midPrice: number;
  spread: number;
  lastPrice?: number;
  lastSize?: number;
  priceChange: number;
  priceDirection: "up" | "down" | "unchanged";
  status: "LIVE" | "STALE" | "INDICATIVE";
  timestamp: Date;
}

export interface SizeBucket {
  size: number;
  label: string;
  bid?: number;
  ask?: number;
}

export interface BondWithQuote extends Bond {
  quote: BondQuote;
  sizeBuckets: SizeBucket[];
}

export interface BondFilter {
  search?: string;
  status?: "LIVE" | "STALE" | "ALL";
  sector?: string;
  minCoupon?: number;
  maxCoupon?: number;
  minMaturity?: Date;
  maxMaturity?: Date;
}
