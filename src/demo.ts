import { quote } from './quote.ts';

const catalog = [
  { sku: 'BOARD-1', name: 'Sample board', price: 12 },
  { sku: 'NAIL-1', name: 'Sample nails', price: 4 },
];

const result = quote(catalog, [
  { sku: 'BOARD-1', qty: 3 },
  { sku: 'NAIL-1', qty: 1 },
  { sku: 'MISSING', qty: 2 },
]);

for (const line of result.lines) {
  console.log(`${line.sku} x${line.qty} = ${line.amount}`);
}
console.log(`total: ${result.total}`);
