/**
 * Google Apps Script Web App URL (deploy as "Execute as me" / "Who has access: Anyone").
 * Set in .env as VITE_GOOGLE_SHEETS_WEBHOOK_URL for POST/GET/PATCH.
 */
export const GOOGLE_SHEETS_WEBHOOK_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL ?? '';
