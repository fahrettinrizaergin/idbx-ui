// Mock Bond Data Generator
import { Bond, BondQuote, BondWithQuote, SizeBucket } from "@/types";

// Sample bond data representing various fixed income securities
const MOCK_BONDS: Bond[] = [
  {
    id: "b001",
    isin: "US912810TM05",
    cusip: "912810TM0",
    name: "US Treasury 2.875% 2032",
    issuer: "US Treasury",
    coupon: 2.875,
    maturity: new Date("2032-05-15"),
    currency: "USD",
    faceValue: 1000,
    rating: "AAA",
    sector: "Government",
  },
  {
    id: "b002",
    isin: "US91282CJK72",
    cusip: "91282CJK7",
    name: "US Treasury 3.500% 2033",
    issuer: "US Treasury",
    coupon: 3.5,
    maturity: new Date("2033-02-15"),
    currency: "USD",
    faceValue: 1000,
    rating: "AAA",
    sector: "Government",
  },
  {
    id: "b003",
    isin: "US037833DV77",
    cusip: "037833DV7",
    name: "Apple Inc 3.250% 2029",
    issuer: "Apple Inc",
    coupon: 3.25,
    maturity: new Date("2029-02-23"),
    currency: "USD",
    faceValue: 1000,
    rating: "AA+",
    sector: "Technology",
  },
  {
    id: "b004",
    isin: "US594918BY43",
    cusip: "594918BY4",
    name: "Microsoft Corp 2.921% 2052",
    issuer: "Microsoft Corp",
    coupon: 2.921,
    maturity: new Date("2052-03-17"),
    currency: "USD",
    faceValue: 1000,
    rating: "AAA",
    sector: "Technology",
  },
  {
    id: "b005",
    isin: "US46625HRL95",
    cusip: "46625HRL9",
    name: "JPMorgan Chase 4.125% 2028",
    issuer: "JPMorgan Chase",
    coupon: 4.125,
    maturity: new Date("2028-12-15"),
    currency: "USD",
    faceValue: 1000,
    rating: "A-",
    sector: "Financials",
  },
  {
    id: "b006",
    isin: "US06051GJJ67",
    cusip: "06051GJJ6",
    name: "Bank of America 3.950% 2031",
    issuer: "Bank of America",
    coupon: 3.95,
    maturity: new Date("2031-04-21"),
    currency: "USD",
    faceValue: 1000,
    rating: "A-",
    sector: "Financials",
  },
  {
    id: "b007",
    isin: "XS2010028699",
    cusip: "",
    name: "Goldman Sachs 1.750% 2030",
    issuer: "Goldman Sachs",
    coupon: 1.75,
    maturity: new Date("2030-01-29"),
    currency: "EUR",
    faceValue: 1000,
    rating: "A",
    sector: "Financials",
  },
  {
    id: "b008",
    isin: "US28176RAC79",
    cusip: "28176RAC7",
    name: "Edison International 4.950% 2030",
    issuer: "Edison International",
    coupon: 4.95,
    maturity: new Date("2030-04-15"),
    currency: "USD",
    faceValue: 1000,
    rating: "BBB",
    sector: "Utilities",
  },
  {
    id: "b009",
    isin: "US345370CW01",
    cusip: "345370CW0",
    name: "Ford Motor 6.100% 2032",
    issuer: "Ford Motor",
    coupon: 6.1,
    maturity: new Date("2032-08-19"),
    currency: "USD",
    faceValue: 1000,
    rating: "BB+",
    sector: "Consumer",
  },
  {
    id: "b010",
    isin: "US369604BQ57",
    cusip: "369604BQ5",
    name: "General Electric 4.350% 2050",
    issuer: "General Electric",
    coupon: 4.35,
    maturity: new Date("2050-05-01"),
    currency: "USD",
    faceValue: 1000,
    rating: "BBB+",
    sector: "Industrials",
  },
  {
    id: "b011",
    isin: "US717081ED96",
    cusip: "717081ED9",
    name: "Pfizer Inc 3.400% 2029",
    issuer: "Pfizer Inc",
    coupon: 3.4,
    maturity: new Date("2029-05-15"),
    currency: "USD",
    faceValue: 1000,
    rating: "A",
    sector: "Healthcare",
  },
  {
    id: "b012",
    isin: "US478160CD87",
    cusip: "478160CD8",
    name: "Johnson & Johnson 2.450% 2026",
    issuer: "Johnson & Johnson",
    coupon: 2.45,
    maturity: new Date("2026-03-01"),
    currency: "USD",
    faceValue: 1000,
    rating: "AAA",
    sector: "Healthcare",
  },
  {
    id: "b013",
    isin: "DE0001102481",
    cusip: "",
    name: "Germany Bund 0.000% 2031",
    issuer: "Germany",
    coupon: 0,
    maturity: new Date("2031-08-15"),
    currency: "EUR",
    faceValue: 1000,
    rating: "AAA",
    sector: "Government",
  },
  {
    id: "b014",
    isin: "GB00BFWFPL34",
    cusip: "",
    name: "UK Gilt 1.625% 2054",
    issuer: "UK Government",
    coupon: 1.625,
    maturity: new Date("2054-10-22"),
    currency: "GBP",
    faceValue: 100,
    rating: "AA",
    sector: "Government",
  },
  {
    id: "b015",
    isin: "US02079KAE47",
    cusip: "02079KAE4",
    name: "Alphabet Inc 1.998% 2026",
    issuer: "Alphabet Inc",
    coupon: 1.998,
    maturity: new Date("2026-08-15"),
    currency: "USD",
    faceValue: 1000,
    rating: "AA+",
    sector: "Technology",
  },
  {
    id: "b016",
    isin: "US023135BY81",
    cusip: "023135BY8",
    name: "Amazon.com 3.600% 2032",
    issuer: "Amazon.com",
    coupon: 3.6,
    maturity: new Date("2032-04-13"),
    currency: "USD",
    faceValue: 1000,
    rating: "AA",
    sector: "Technology",
  },
  {
    id: "b017",
    isin: "US91324PCW77",
    cusip: "91324PCW7",
    name: "UnitedHealth 4.200% 2047",
    issuer: "UnitedHealth Group",
    coupon: 4.2,
    maturity: new Date("2047-01-15"),
    currency: "USD",
    faceValue: 1000,
    rating: "A+",
    sector: "Healthcare",
  },
  {
    id: "b018",
    isin: "US251525AX95",
    cusip: "251525AX9",
    name: "Deutsche Bank 3.729% 2030",
    issuer: "Deutsche Bank",
    coupon: 3.729,
    maturity: new Date("2030-01-14"),
    currency: "USD",
    faceValue: 1000,
    rating: "BBB+",
    sector: "Financials",
  },
  {
    id: "b019",
    isin: "US91282CKB89",
    cusip: "91282CKB8",
    name: "US Treasury 4.000% 2042",
    issuer: "US Treasury",
    coupon: 4.0,
    maturity: new Date("2042-11-15"),
    currency: "USD",
    faceValue: 1000,
    rating: "AAA",
    sector: "Government",
  },
  {
    id: "b020",
    isin: "US172967LC54",
    cusip: "172967LC5",
    name: "Citigroup 4.412% 2031",
    issuer: "Citigroup",
    coupon: 4.412,
    maturity: new Date("2031-03-31"),
    currency: "USD",
    faceValue: 1000,
    rating: "A-",
    sector: "Financials",
  },
];

// Generate additional bonds to simulate a larger dataset
function generateAdditionalBonds(count: number): Bond[] {
  const issuers = [
    "Verizon",
    "AT&T",
    "Comcast",
    "Disney",
    "Netflix",
    "Tesla",
    "Meta",
    "Nvidia",
    "Intel",
    "IBM",
    "Walmart",
    "Target",
    "Costco",
    "Home Depot",
    "Lowes",
    "Exxon Mobil",
    "Chevron",
    "Shell",
    "BP",
    "TotalEnergies",
    "Procter & Gamble",
    "Coca-Cola",
    "PepsiCo",
    "Nestle",
    "Unilever",
  ];
  const sectors = [
    "Technology",
    "Financials",
    "Consumer",
    "Energy",
    "Healthcare",
    "Industrials",
    "Utilities",
  ];
  const ratings = [
    "AAA",
    "AA+",
    "AA",
    "AA-",
    "A+",
    "A",
    "A-",
    "BBB+",
    "BBB",
    "BBB-",
    "BB+",
    "BB",
  ];

  const bonds: Bond[] = [];
  for (let i = 0; i < count; i++) {
    const issuer = issuers[Math.floor(Math.random() * issuers.length)];
    const coupon = Math.round((Math.random() * 6 + 1) * 100) / 100;
    const maturityYear = 2025 + Math.floor(Math.random() * 30);

    bonds.push({
      id: `b${(21 + i).toString().padStart(3, "0")}`,
      isin: `US${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
      name: `${issuer} ${coupon.toFixed(3)}% ${maturityYear}`,
      issuer,
      coupon,
      maturity: new Date(
        `${maturityYear}-${String(Math.floor(Math.random() * 12) + 1).padStart(
          2,
          "0"
        )}-15`
      ),
      currency:
        Math.random() > 0.8 ? (Math.random() > 0.5 ? "EUR" : "GBP") : "USD",
      faceValue: 1000,
      rating: ratings[Math.floor(Math.random() * ratings.length)],
      sector: sectors[Math.floor(Math.random() * sectors.length)],
    });
  }
  return bonds;
}

// Generate quote for a bond
function generateQuote(bondId: string): BondQuote {
  const basePrice = 95 + Math.random() * 15;
  const spread = 0.05 + Math.random() * 0.3;
  const lastChange = (Math.random() - 0.5) * 0.5;

  return {
    bondId,
    bid: Math.round((basePrice - spread / 2) * 1000) / 1000,
    ask: Math.round((basePrice + spread / 2) * 1000) / 1000,
    bidSize: (Math.floor(Math.random() * 50) + 5) * 1000000,
    askSize: (Math.floor(Math.random() * 50) + 5) * 1000000,
    midPrice: Math.round(basePrice * 1000) / 1000,
    spread: Math.round(spread * 1000) / 1000,
    lastPrice: Math.round((basePrice + lastChange) * 1000) / 1000,
    lastSize: Math.floor(Math.random() * 10 + 1) * 1000000,
    priceChange: Math.round(lastChange * 1000) / 1000,
    priceDirection:
      lastChange > 0.01 ? "up" : lastChange < -0.01 ? "down" : "unchanged",
    status: Math.random() > 0.1 ? "LIVE" : "STALE",
    timestamp: new Date(),
  };
}

// Generate size buckets for a bond
function generateSizeBuckets(basePrice: number): SizeBucket[] {
  return [
    {
      size: 10000000,
      label: "10M",
      bid: Math.round((basePrice - 0.02) * 1000) / 1000,
      ask: Math.round((basePrice + 0.02) * 1000) / 1000,
    },
    {
      size: 50000000,
      label: "50M",
      bid: Math.round((basePrice - 0.05) * 1000) / 1000,
      ask: Math.round((basePrice + 0.05) * 1000) / 1000,
    },
    {
      size: 100000000,
      label: "100M",
      bid: Math.round((basePrice - 0.1) * 1000) / 1000,
      ask: Math.round((basePrice + 0.1) * 1000) / 1000,
    },
  ];
}

// Get all mock bonds
export function getMockBonds(): Bond[] {
  return [...MOCK_BONDS, ...generateAdditionalBonds(80)];
}

// Get bonds with quotes
export function getMockBondsWithQuotes(): BondWithQuote[] {
  return getMockBonds().map((bond) => {
    const quote = generateQuote(bond.id);
    return {
      ...bond,
      quote,
      sizeBuckets: generateSizeBuckets(quote.midPrice),
    };
  });
}

// Simulate price update for a bond
export function simulatePriceUpdate(currentQuote: BondQuote): BondQuote {
  const change = (Math.random() - 0.5) * 0.1;
  const newMid = currentQuote.midPrice + change;
  const spread = currentQuote.spread;

  return {
    ...currentQuote,
    bid: Math.round((newMid - spread / 2) * 1000) / 1000,
    ask: Math.round((newMid + spread / 2) * 1000) / 1000,
    midPrice: Math.round(newMid * 1000) / 1000,
    priceChange: Math.round(change * 1000) / 1000,
    priceDirection:
      change > 0.01 ? "up" : change < -0.01 ? "down" : "unchanged",
    status: Math.random() > 0.05 ? "LIVE" : "STALE",
    timestamp: new Date(),
  };
}

// Get a single bond by ID
export function getMockBondById(id: string): BondWithQuote | undefined {
  const bonds = getMockBondsWithQuotes();
  return bonds.find((b) => b.id === id);
}

// Get bonds by ISIN
export function getMockBondByIsin(isin: string): BondWithQuote | undefined {
  const bonds = getMockBondsWithQuotes();
  return bonds.find((b) => b.isin === isin);
}
