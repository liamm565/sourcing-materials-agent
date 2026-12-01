# Sourcing materials

The materials path. It looks up sample items by id, applies a quantity, and totals a quote. Ids that are not in the sample catalog are left out.

Part of [Little Works](https://little-works.com). This repository is a small sample of that product. It is not the production service.

## Run the sample

Node.js 22 or newer. From this directory:

```
npm run demo
```

No install. The catalog is two fictional items, BOARD-1 and NAIL-1.

You should see BOARD-1 at 36, NAIL-1 at 4, and a total of 40. The missing id does not appear.

## Files

- `src/quote.ts` — turn requested quantities into priced lines and a total.
- `src/demo.ts` — runs a two-line quote and one unknown id.
