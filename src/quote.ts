/**
 * A quote is catalog rows plus a quantity. Unknown ids are skipped.
 * Prices in this file are sample numbers.
 */

export type Item = {
  sku: string;
  name: string;
  price: number;
};

export type Line = {
  sku: string;
  name: string;
  qty: number;
  amount: number;
};

export type Quote = {
  lines: Line[];
  total: number;
};

export function quote(catalog: Item[], request: { sku: string; qty: number }[]): Quote {
  const lines: Line[] = [];
  for (const row of request) {
    const item = catalog.find((entry) => entry.sku === row.sku);
    const qty = Math.max(0, Math.floor(row.qty));
    if (!item || qty < 1) continue;
    lines.push({ sku: item.sku, name: item.name, qty, amount: item.price * qty });
  }
  const total = lines.reduce((sum, line) => sum + line.amount, 0);
  return { lines, total };
}
