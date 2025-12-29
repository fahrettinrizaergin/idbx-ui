// Order and Execution Types

export type OrderSide = "BUY" | "SELL";
export type OrderType = "MARKET" | "LIMIT" | "RFQ";
export type OrderStatus =
  | "PENDING"
  | "WORKING"
  | "FILLED"
  | "PARTIAL"
  | "CANCELLED"
  | "REJECTED";

export interface Order {
  id: string;
  bondId: string;
  isin: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  price?: number;
  limitPrice?: number;
  status: OrderStatus;
  filledQuantity: number;
  avgPrice?: number;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
  notes?: string;
}

export interface Execution {
  id: string;
  orderId: string;
  bondId: string;
  isin: string;
  side: OrderSide;
  quantity: number;
  price: number;
  counterparty?: string;
  venue?: string;
  executedAt: Date;
  settlementDate: Date;
  fees?: number;
}

export interface OrderRequest {
  bondId: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  price?: number;
  expiresAt?: Date;
  notes?: string;
}

export interface BlotterEntry {
  id: string;
  order: Order;
  executions: Execution[];
  pnl?: number;
  status: OrderStatus;
}
