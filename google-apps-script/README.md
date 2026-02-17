# AuraReta Orders – Google Apps Script

This script backs the React app’s order storage, admin orders page, and shipping workflow.

## Sheet setup

1. Create a new Google Sheet (or use an existing one).
2. Name a sheet **Orders** (or use the first sheet).
3. **Row 1** headers (exact order). If the sheet is empty, the script writes these automatically. Otherwise add the shipping columns if missing:

   `timestamp` | `orderId` | `customerName` | `customerEmail` | `address` | `city` | `state` | `zip` | `items` | `total` | `paymentStatus` | `trackingNumber` | `carrier` | `shippedDate`

## Deploy

1. In the Sheet: **Extensions → Apps Script**.
2. Replace any default code with the contents of `OrdersWebApp.gs`.
3. **Deploy → New deployment → Web app**.
   - **Execute as:** Me  
   - **Who has access:** Anyone  
4. Copy the **Web app URL**.
5. In the React app root, create `.env` and set:
   ```env
   VITE_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
   ```
6. Restart the dev server (`npm run dev`) after changing `.env`.

## Endpoints

- **GET** (same URL): returns `{ orders: [...] }`. Each order includes `trackingNumber`, `carrier`, `shippedDate`, and `trackingUrl` (generated from carrier + tracking number for USPS, UPS, FedEx, DHL).
- **POST** (create order): body = `{ orderId, customerName, customerEmail, address, city, state, zip, items, total, paymentStatus? }`. Appends one row; returns `{ success: true }`.
- **POST** (update): body = `{ action: "update", orderId, paymentStatus?, trackingNumber?, carrier?, shippedDate? }`. Updates only the fields sent. If `trackingNumber` is provided, `paymentStatus` is set to `"Shipped"`. Returns `{ success: true }`.
