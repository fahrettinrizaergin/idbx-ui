// Mock Order and Execution Data
import {
  Order,
  Execution,
  BlotterEntry,
  OrderSide,
  OrderStatus,
} from "@/types";
import { getMockBonds } from "./bonds";

// Generate mock orders
export function getMockOrders(): Order[] {
  const bonds = getMockBonds();
  const orders: Order[] = [];
  const sides: OrderSide[] = ["BUY", "SELL"];
  const statuses: OrderStatus[] = [
    "PENDING",
    "WORKING",
    "FILLED",
    "PARTIAL",
    "CANCELLED",
    "REJECTED",
  ];

  for (let i = 0; i < 25; i++) {
    const bond = bonds[Math.floor(Math.random() * bonds.length)];
    const side = sides[Math.floor(Math.random() * 2)];
    const status = statuses[Math.floor(Math.random() * 6)];
    const quantity = (Math.floor(Math.random() * 50) + 5) * 1000000;
    const price = 95 + Math.random() * 10;
    const createdAt = new Date(Date.now() - Math.random() * 86400000 * 7);

    let filledQuantity = 0;
    if (status === "FILLED") filledQuantity = quantity;
    else if (status === "PARTIAL")
      filledQuantity = Math.floor(quantity * Math.random());

    orders.push({
      id: `ord-${i.toString().padStart(5, "0")}`,
      bondId: bond.id,
      isin: bond.isin,
      side,
      type: ["MARKET", "LIMIT", "RFQ"][
        Math.floor(Math.random() * 3)
      ] as Order["type"],
      quantity,
      price: Math.round(price * 100) / 100,
      limitPrice:
        Math.round((price + (side === "BUY" ? -0.1 : 0.1)) * 100) / 100,
      status,
      filledQuantity,
      avgPrice: filledQuantity > 0 ? Math.round(price * 100) / 100 : undefined,
      createdAt,
      updatedAt: new Date(createdAt.getTime() + Math.random() * 3600000),
    });
  }

  return orders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

// Generate mock executions
export function getMockExecutions(): Execution[] {
  const orders = getMockOrders().filter((o) => o.filledQuantity > 0);
  const executions: Execution[] = [];
  const venues = ["Tradeweb", "MarketAxess", "Bloomberg", "BATS", "Direct"];
  const counterparties = [
    "GS",
    "MS",
    "JPM",
    "CITI",
    "BAC",
    "DB",
    "BARC",
    "UBS",
  ];

  orders.forEach((order, idx) => {
    const numExecs =
      order.status === "PARTIAL" ? Math.floor(Math.random() * 3) + 1 : 1;
    let remainingQty = order.filledQuantity;

    for (let i = 0; i < numExecs && remainingQty > 0; i++) {
      const qty =
        i === numExecs - 1
          ? remainingQty
          : Math.floor(remainingQty * Math.random() * 0.8);
      remainingQty -= qty;

      executions.push({
        id: `exec-${idx.toString().padStart(5, "0")}-${i}`,
        orderId: order.id,
        bondId: order.bondId,
        isin: order.isin,
        side: order.side,
        quantity: qty,
        price: order.avgPrice! + (Math.random() - 0.5) * 0.05,
        counterparty:
          counterparties[Math.floor(Math.random() * counterparties.length)],
        venue: venues[Math.floor(Math.random() * venues.length)],
        executedAt: new Date(order.createdAt.getTime() + Math.random() * 60000),
        settlementDate: new Date(Date.now() + 2 * 86400000),
        fees: Math.round(qty * 0.0001),
      });
    }
  });

  return executions.sort(
    (a, b) => b.executedAt.getTime() - a.executedAt.getTime()
  );
}

// Get blotter entries
export function getMockBlotterEntries(): BlotterEntry[] {
  const orders = getMockOrders();
  const executions = getMockExecutions();

  return orders.map((order) => {
    const orderExecs = executions.filter((e) => e.orderId === order.id);
    const avgPrice = order.avgPrice || 0;
    const currentPrice = avgPrice + (Math.random() - 0.5) * 0.5;
    const pnl =
      order.side === "BUY"
        ? ((currentPrice - avgPrice) * order.filledQuantity) / 100
        : ((avgPrice - currentPrice) * order.filledQuantity) / 100;

    return {
      id: `blot-${order.id}`,
      order,
      executions: orderExecs,
      pnl: order.filledQuantity > 0 ? Math.round(pnl * 100) / 100 : undefined,
      status: order.status,
    };
  });
}
