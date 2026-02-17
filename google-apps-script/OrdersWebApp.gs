/**
 * AuraReta Orders – Google Apps Script Web App
 *
 * Setup:
 * 1. Create a Google Sheet with a sheet named "Orders" (or use the first sheet).
 * 2. Row 1 headers: timestamp | orderId | customerName | customerEmail | address | city | state | zip | items | total | paymentStatus | trackingNumber | carrier | shippedDate
 * 3. Deploy as Web app. Execute as: Me. Who has access: Anyone.
 * 4. Set VITE_GOOGLE_SHEETS_WEBHOOK_URL in your .env to the Web app URL.
 *
 * Endpoints:
 * - GET: Returns all orders with trackingNumber, carrier, shippedDate, trackingUrl.
 * - POST: Create order (append row).
 * - POST action "update": Update paymentStatus and/or trackingNumber, carrier, shippedDate. If trackingNumber provided, paymentStatus is set to "Shipped".
 */

const SHEET_NAME = 'Orders';
const HEADERS = ['timestamp', 'orderId', 'customerName', 'customerEmail', 'address', 'city', 'state', 'zip', 'items', 'total', 'paymentStatus', 'trackingNumber', 'carrier', 'shippedDate'];

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  return sheet;
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    return;
  }
  var row1 = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  if (row1.indexOf('trackingNumber') === -1) {
    var nextCol = sheet.getLastColumn() + 1;
    sheet.getRange(1, nextCol, 1, nextCol + 2).setValues([['trackingNumber', 'carrier', 'shippedDate']]);
  }
}

/**
 * Generate tracking URL for a carrier and tracking number.
 */
function getTrackingUrl(carrier, trackingNumber) {
  if (!carrier || !trackingNumber) return '';
  var c = String(carrier).toLowerCase();
  var tn = String(trackingNumber).trim();
  if (!tn) return '';
  if (c === 'usps') return 'https://tools.usps.com/go/TrackConfirmAction?tLabels=' + encodeURIComponent(tn);
  if (c === 'ups') return 'https://www.ups.com/track?loc=en_US&tracknum=' + encodeURIComponent(tn);
  if (c === 'fedex') return 'https://www.fedex.com/fedextrack/?trknbr=' + encodeURIComponent(tn);
  if (c === 'dhl') return 'https://www.dhl.com/global-en/home/tracking.html?tracking-id=' + encodeURIComponent(tn);
  return '';
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * GET – return all rows as JSON array with trackingUrl added.
 */
function doGet() {
  const sheet = getSheet();
  ensureHeaders(sheet);
  const data = sheet.getDataRange().getValues();
  if (data.length < 2) {
    return jsonResponse({ orders: [] });
  }
  const headers = data[0];
  const orders = [];
  for (var i = 1; i < data.length; i++) {
    const row = data[i];
    const obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j] != null ? row[j] : '';
    }
    obj.trackingUrl = getTrackingUrl(obj.carrier, obj.trackingNumber);
    orders.push(obj);
  }
  return jsonResponse({ orders: orders });
}

/**
 * POST – create order (append row) or update (action: "update").
 */
function doPost(e) {
  if (!e || !e.postData || !e.postData.contents) {
    return jsonResponse({ success: false, error: 'No body' });
  }
  var data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return jsonResponse({ success: false, error: 'Invalid JSON' });
  }

  if (data.action === 'update') {
    return updateOrder(data);
  }

  return appendOrder(data);
}

/**
 * Append a new order row.
 */
function appendOrder(data) {
  const sheet = getSheet();
  ensureHeaders(sheet);
  const itemsStr = typeof data.items === 'string' ? data.items : JSON.stringify(data.items || []);
  const paymentStatus = data.paymentStatus && data.paymentStatus.toString().trim() ? data.paymentStatus : 'Pending';
  const row = [
    new Date(),
    data.orderId || '',
    data.customerName || '',
    data.customerEmail || '',
    data.address || '',
    data.city || '',
    data.state || '',
    data.zip || '',
    itemsStr,
    data.total != null ? data.total : '',
    paymentStatus,
    '',
    '',
    ''
  ];
  sheet.appendRow(row);
  return jsonResponse({ success: true });
}

/**
 * Update order row by orderId. Only updates fields that are provided.
 * If trackingNumber is provided, paymentStatus is set to "Shipped".
 */
function updateOrder(data) {
  var orderId = data.orderId;
  if (!orderId) {
    return jsonResponse({ success: false, error: 'orderId required' });
  }
  const sheet = getSheet();
  ensureHeaders(sheet);
  const sheetData = sheet.getDataRange().getValues();
  if (sheetData.length < 2) {
    return jsonResponse({ success: false, error: 'No orders found' });
  }
  const headers = sheetData[0];
  const orderIdCol = headers.indexOf('orderId');
  if (orderIdCol < 0) {
    return jsonResponse({ success: false, error: 'Sheet missing orderId column' });
  }
  var rowIndex = -1;
  for (var i = 1; i < sheetData.length; i++) {
    if (String(sheetData[i][orderIdCol]).trim() === String(orderId).trim()) {
      rowIndex = i;
      break;
    }
  }
  if (rowIndex < 0) {
    return jsonResponse({ success: false, error: 'Order not found' });
  }

  var paymentStatus = data.paymentStatus;
  if (data.trackingNumber && String(data.trackingNumber).trim()) {
    paymentStatus = 'Shipped';
  }

  var updates = [];
  if (paymentStatus !== undefined && paymentStatus !== null) {
    var col = headers.indexOf('paymentStatus');
    if (col >= 0) updates.push({ col: col, value: paymentStatus });
  }
  if (data.trackingNumber !== undefined && data.trackingNumber !== null) {
    var col = headers.indexOf('trackingNumber');
    if (col >= 0) updates.push({ col: col, value: data.trackingNumber });
  }
  if (data.carrier !== undefined && data.carrier !== null) {
    var col = headers.indexOf('carrier');
    if (col >= 0) updates.push({ col: col, value: data.carrier });
  }
  if (data.shippedDate !== undefined && data.shippedDate !== null) {
    var col = headers.indexOf('shippedDate');
    if (col >= 0) updates.push({ col: col, value: data.shippedDate });
  }

  for (var u = 0; u < updates.length; u++) {
    sheet.getRange(rowIndex + 1, updates[u].col + 1).setValue(updates[u].value);
  }
  return jsonResponse({ success: true });
}
