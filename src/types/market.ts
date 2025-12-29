// Market Data and Market Axes Types

export interface MarketDepth {
  bondId: string;
  bids: DepthLevel[];
  asks: DepthLevel[];
  timestamp: Date;
}

export interface DepthLevel {
  price: number;
  size: number;
  count: number;
  dealer?: string;
}

export interface MarketAxe {
  id: string;
  bondId: string;
  isin: string;
  bondName: string;
  dealer: string;
  dealerCode: string;
  side: "BUY" | "SELL";
  size: number;
  price?: number;
  spread?: number;
  isIndicative: boolean;
  validUntil: Date;
  createdAt: Date;
  notes?: string;
}

export interface MidMatchRequest {
  bondId: string;
  side: "BUY" | "SELL";
  quantity: number;
  targetPrice?: number;
  tolerance?: number;
}

export interface MidMatchResult {
  id: string;
  request: MidMatchRequest;
  status: "SEARCHING" | "MATCHED" | "PARTIAL" | "NO_MATCH" | "EXPIRED";
  matchedQuantity?: number;
  matchedPrice?: number;
  counterparty?: string;
  matchedAt?: Date;
}

export interface MarketStats {
  totalVolume: number;
  totalTrades: number;
  topMovers: {
    bondId: string;
    isin: string;
    change: number;
    changePercent: number;
  }[];
  averageSpread: number;
}
