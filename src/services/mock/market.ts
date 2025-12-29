// Mock Market Data - Market Axes, Depth, RFQs
import { MarketAxe, MarketDepth, DepthLevel, RFQ, RFQQuote } from "@/types";
import { getMockBonds } from "./bonds";

const DEALERS = [
  { name: "Goldman Sachs", code: "GS" },
  { name: "Morgan Stanley", code: "MS" },
  { name: "JPMorgan", code: "JPM" },
  { name: "Citigroup", code: "CITI" },
  { name: "Bank of America", code: "BAC" },
  { name: "Deutsche Bank", code: "DB" },
  { name: "Barclays", code: "BARC" },
  { name: "UBS", code: "UBS" },
  { name: "Credit Suisse", code: "CS" },
  { name: "HSBC", code: "HSBC" },
];

// Generate mock market axes
export function getMockMarketAxes(): MarketAxe[] {
  const bonds = getMockBonds();
  const axes: MarketAxe[] = [];

  // Generate 50-100 random axes
  const count = 50 + Math.floor(Math.random() * 50);

  for (let i = 0; i < count; i++) {
    const bond = bonds[Math.floor(Math.random() * bonds.length)];
    const dealer = DEALERS[Math.floor(Math.random() * DEALERS.length)];
    const side = Math.random() > 0.5 ? "BUY" : "SELL";
    const basePrice = 95 + Math.random() * 10;

    axes.push({
      id: `axe-${i.toString().padStart(4, "0")}`,
      bondId: bond.id,
      isin: bond.isin,
      bondName: bond.name,
      dealer: dealer.name,
      dealerCode: dealer.code,
      side,
      size: (Math.floor(Math.random() * 100) + 5) * 1000000,
      price: Math.round(basePrice * 100) / 100,
      spread: Math.round(Math.random() * 0.5 * 100) / 100,
      isIndicative: Math.random() > 0.7,
      validUntil: new Date(Date.now() + Math.random() * 3600000 * 8),
      createdAt: new Date(Date.now() - Math.random() * 3600000 * 4),
    });
  }

  return axes;
}

// Generate mock market depth
export function getMockMarketDepth(bondId: string): MarketDepth {
  const basePrice = 98 + Math.random() * 4;
  const spread = 0.1 + Math.random() * 0.2;

  const bids: DepthLevel[] = [];
  const asks: DepthLevel[] = [];

  // Generate 5-10 levels on each side
  const levels = 5 + Math.floor(Math.random() * 5);

  for (let i = 0; i < levels; i++) {
    const dealer = DEALERS[Math.floor(Math.random() * DEALERS.length)];

    bids.push({
      price: Math.round((basePrice - spread / 2 - i * 0.02) * 1000) / 1000,
      size: (Math.floor(Math.random() * 50) + 5) * 1000000,
      count: Math.floor(Math.random() * 5) + 1,
      dealer: dealer.code,
    });

    asks.push({
      price: Math.round((basePrice + spread / 2 + i * 0.02) * 1000) / 1000,
      size: (Math.floor(Math.random() * 50) + 5) * 1000000,
      count: Math.floor(Math.random() * 5) + 1,
      dealer: dealer.code,
    });
  }

  return {
    bondId,
    bids: bids.sort((a, b) => b.price - a.price),
    asks: asks.sort((a, b) => a.price - b.price),
    timestamp: new Date(),
  };
}

// Generate mock RFQs
export function getMockRFQs(): RFQ[] {
  const bonds = getMockBonds();
  const rfqs: RFQ[] = [];

  for (let i = 0; i < 15; i++) {
    const bond = bonds[Math.floor(Math.random() * bonds.length)];
    const createdAt = new Date(Date.now() - Math.random() * 3600000 * 2);
    const sides: Array<"BUY" | "SELL" | "TWO_WAY"> = ["BUY", "SELL", "TWO_WAY"];
    const side = sides[Math.floor(Math.random() * 3)];
    const status = ["PENDING", "QUOTED", "ACCEPTED", "REJECTED", "EXPIRED"][
      Math.floor(Math.random() * 5)
    ] as RFQ["status"];

    const quotes: RFQQuote[] = [];
    const numQuotes = Math.floor(Math.random() * 5) + 1;

    for (let j = 0; j < numQuotes; j++) {
      const dealer = DEALERS[Math.floor(Math.random() * DEALERS.length)];
      const basePrice = 98 + Math.random() * 4;

      quotes.push({
        id: `quote-${i}-${j}`,
        rfqId: `rfq-${i.toString().padStart(4, "0")}`,
        dealer: dealer.name,
        dealerCode: dealer.code,
        bidPrice:
          side !== "SELL"
            ? Math.round((basePrice - 0.05) * 100) / 100
            : undefined,
        askPrice:
          side !== "BUY"
            ? Math.round((basePrice + 0.05) * 100) / 100
            : undefined,
        bidSize:
          side !== "SELL"
            ? (Math.floor(Math.random() * 50) + 5) * 1000000
            : undefined,
        askSize:
          side !== "BUY"
            ? (Math.floor(Math.random() * 50) + 5) * 1000000
            : undefined,
        validUntil: new Date(Date.now() + Math.random() * 300000),
        quotedAt: new Date(createdAt.getTime() + Math.random() * 60000),
        isIndicative: Math.random() > 0.8,
      });
    }

    rfqs.push({
      id: `rfq-${i.toString().padStart(4, "0")}`,
      bondId: bond.id,
      isin: bond.isin,
      bondName: bond.name,
      side,
      quantity: (Math.floor(Math.random() * 50) + 5) * 1000000,
      status,
      createdAt,
      expiresAt: new Date(createdAt.getTime() + 300000),
      quotes,
    });
  }

  return rfqs;
}

// Get dealers list
export function getDealers() {
  return DEALERS;
}
