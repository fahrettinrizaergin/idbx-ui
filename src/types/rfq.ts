// RFQ (Request for Quote) / RFM Types

export type RFQStatus =
  | "PENDING"
  | "QUOTED"
  | "ACCEPTED"
  | "REJECTED"
  | "EXPIRED"
  | "CANCELLED";
export type RFQSide = "BUY" | "SELL" | "TWO_WAY";

export interface RFQ {
  id: string;
  bondId: string;
  isin: string;
  bondName: string;
  side: RFQSide;
  quantity: number;
  status: RFQStatus;
  createdAt: Date;
  expiresAt: Date;
  quotes: RFQQuote[];
  selectedQuoteId?: string;
}

export interface RFQQuote {
  id: string;
  rfqId: string;
  dealer: string;
  dealerCode: string;
  bidPrice?: number;
  askPrice?: number;
  bidSize?: number;
  askSize?: number;
  validUntil: Date;
  quotedAt: Date;
  isIndicative: boolean;
}

export interface RFQRequest {
  bondId: string;
  side: RFQSide;
  quantity: number;
  dealers?: string[];
  expiresInSeconds?: number;
  notes?: string;
}

export interface RFQResponse {
  rfqId: string;
  quoteId: string;
  side: "BUY" | "SELL";
  quantity: number;
  price: number;
}
