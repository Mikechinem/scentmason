function jsonOutput(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  if (!e || !e.parameter || e.parameter.action !== "recentOrders") {
    return ContentService.createTextOutput(
      "ScentMason Ingestion Engine is Active and Online. Ready for POST requests."
    ).setMimeType(ContentService.MimeType.TEXT);
  }

  var expectedToken = PropertiesService.getScriptProperties()
    .getProperty("PURCHASE_NOTIFICATIONS_READ_TOKEN");
  var suppliedToken = String(e.parameter.token || "");

  if (!expectedToken || suppliedToken !== expectedToken) {
    return jsonOutput({ error: "Unauthorized" });
  }

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var lastRow = sheet.getLastRow();
    var lastColumn = sheet.getLastColumn();

    if (lastRow < 2 || lastColumn < 1) {
      return jsonOutput({ orders: [] });
    }

    var headers = sheet
      .getRange(1, 1, 1, lastColumn)
      .getDisplayValues()[0]
      .map(function (header) {
        return String(header).trim();
      });

    var timestampIndex = headers.indexOf("Time Stamp");
    var nameIndex = headers.indexOf("Full Name");
    var stateIndex = headers.indexOf("State");

    if (timestampIndex < 0 || nameIndex < 0 || stateIndex < 0) {
      return jsonOutput({ error: "Required order columns were not found." });
    }

    var rows = sheet
      .getRange(2, 1, lastRow - 1, lastColumn)
      .getValues();

    var now = Date.now();
    var fourteenDaysAgo = now - 14 * 24 * 60 * 60 * 1000;
    var orders = [];

    rows.forEach(function (row) {
      var timestamp = row[timestampIndex];
      if (!(timestamp instanceof Date) || isNaN(timestamp.getTime())) return;

      var time = timestamp.getTime();
      if (time < fourteenDaysAgo || time > now) return;

      var fullName = String(row[nameIndex] || "").trim();
      var state = String(row[stateIndex] || "").trim();
      var firstName = fullName.split(/\s+/)[0];

      if (!firstName || !state) return;

      orders.push({
        firstName: firstName,
        state: state,
        purchasedAt: timestamp.toISOString()
      });
    });

    orders.sort(function (a, b) {
      return new Date(b.purchasedAt).getTime() -
        new Date(a.purchasedAt).getTime();
    });

    return jsonOutput({ orders: orders });
  } catch (error) {
    return jsonOutput({ error: String(error) });
  }
}

var ORDER_COLUMNS = {
  eventId: 2,
  paidSets: 13,
  freeDiffuser: 14,
  source: 15,
  metaStatus: 16,
  tiktokStatus: 17,
  metaUpdatedAt: 18,
  tiktokUpdatedAt: 19,
  sourceUrl: 20
};

function ensureTrackingHeaders(sheet) {
  var headers = [
    "Paid Sets",
    "Free Diffuser Granted",
    "Order Source",
    "Meta CAPI Status",
    "TikTok Events API Status",
    "Meta CAPI Updated At",
    "TikTok Events API Updated At",
    "Order Source URL"
  ];
  var current = sheet.getRange(1, 13, 1, headers.length).getDisplayValues()[0];

  headers.forEach(function (header, index) {
    if (!String(current[index] || "").trim()) {
      sheet.getRange(1, 13 + index).setValue(header);
    }
  });
}

function findOrderRow(sheet, orderId) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;

  var ids = sheet
    .getRange(2, ORDER_COLUMNS.eventId, lastRow - 1, 1)
    .getDisplayValues();

  for (var index = 0; index < ids.length; index++) {
    if (String(ids[index][0] || "").trim() === orderId) {
      return index + 2;
    }
  }

  return -1;
}

function normalizePhone(value) {
  return String(value || "").replace(/\D/g, "");
}

function findRecentMatchingOrderRow(sheet, payload, now) {
  var phone = normalizePhone(payload.phone);
  var paidSets = String(payload.paidSets || "").trim();
  var oilCount = Number(payload.oilBottlesOrdered || payload.oilBottlesTotal || 0);
  if (!phone || !paidSets) return -1;

  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return -1;

  var rows = sheet.getRange(2, 1, lastRow - 1, 13).getValues();
  var cutoff = now - 24 * 60 * 60 * 1000;

  for (var index = rows.length - 1; index >= 0; index--) {
    var row = rows[index];
    var createdAt = row[0];
    if (!(createdAt instanceof Date) || isNaN(createdAt.getTime())) continue;
    if (createdAt.getTime() < cutoff || createdAt.getTime() > now) continue;

    if (
      normalizePhone(row[3]) === phone &&
      String(row[12] || "").trim() === paidSets &&
      Number(row[10] || 0) === oilCount
    ) {
      return index + 2;
    }
  }

  return -1;
}

function readOrderTrackingStatus(sheet, rowNumber, orderId, duplicate) {
  var values = sheet.getRange(rowNumber, 16, 1, 2).getDisplayValues()[0];
  return {
    success: true,
    recorded: true,
    duplicate: Boolean(duplicate),
    orderId: orderId,
    metaStatus: String(values[0] || "pending").toLowerCase(),
    tiktokStatus: String(values[1] || "pending").toLowerCase()
  };
}

function handleOrderPost(payload, sheet) {
  var orderId = String(
    payload.idempotencyKey || payload.orderId || payload.eventId || ""
  ).trim();

  if (!orderId) {
    return jsonOutput({ success: false, recorded: false, error: "Missing order ID." });
  }

  ensureTrackingHeaders(sheet);

  var existingRow = findOrderRow(sheet, orderId);
  if (existingRow > 0) {
    var retryResult = readOrderTrackingStatus(sheet, existingRow, orderId, true);
    retryResult.requestId = orderId;
    retryResult.duplicateReason = "idempotency_key";
    return jsonOutput(retryResult);
  }

  var now = Date.now();
  var recentMatchingRow = findRecentMatchingOrderRow(sheet, payload, now);
  if (recentMatchingRow > 0) {
    var existingOrderId = String(
      sheet.getRange(recentMatchingRow, ORDER_COLUMNS.eventId).getDisplayValue() || ""
    ).trim();
    var matchingResult = readOrderTrackingStatus(
      sheet,
      recentMatchingRow,
      existingOrderId,
      true
    );
    matchingResult.requestId = orderId;
    matchingResult.duplicateReason = "same_customer_package_within_24h";
    return jsonOutput(matchingResult);
  }

  var row = [
    new Date(),
    orderId,
    payload.name || "",
    payload.phone || "",
    payload.whatsapp || "",
    payload.email || "",
    payload.state || "",
    payload.city || "",
    payload.address || "",
    payload.sets || "",
    payload.oilBottlesTotal || 0,
    payload.total || 0,
    payload.paidSets || "",
    payload.freeDiffuserGranted ? "Yes" : "No",
    payload.source || "website",
    "pending",
    "pending",
    "",
    "",
    payload.eventSourceUrl || ""
  ];

  sheet.appendRow(row);
  var createdRow = sheet.getLastRow();

  var createdResult = readOrderTrackingStatus(sheet, createdRow, orderId, false);
  createdResult.requestId = orderId;
  createdResult.duplicateReason = "new_order";
  return jsonOutput(createdResult);
}

function handleTrackingStatusPost(payload, sheet) {
  var orderId = String(payload.orderId || payload.eventId || "").trim();
  var channel = String(payload.channel || "").toLowerCase();
  var status = String(payload.status || "").toLowerCase();

  if (!orderId || (channel !== "meta" && channel !== "tiktok")) {
    return jsonOutput({ success: false, error: "Invalid tracking status request." });
  }
  if (status !== "sent" && status !== "failed" && status !== "pending") {
    return jsonOutput({ success: false, error: "Invalid tracking status." });
  }

  ensureTrackingHeaders(sheet);
  var rowNumber = findOrderRow(sheet, orderId);
  if (rowNumber < 0) {
    return jsonOutput({ success: false, error: "Order ID was not found." });
  }

  var statusColumn = channel === "meta"
    ? ORDER_COLUMNS.metaStatus
    : ORDER_COLUMNS.tiktokStatus;
  var timestampColumn = channel === "meta"
    ? ORDER_COLUMNS.metaUpdatedAt
    : ORDER_COLUMNS.tiktokUpdatedAt;

  sheet.getRange(rowNumber, statusColumn).setValue(status);
  sheet.getRange(rowNumber, timestampColumn).setValue(new Date());

  return jsonOutput(readOrderTrackingStatus(sheet, rowNumber, orderId, false));
}

function handleOrderStatusPost(payload, sheet) {
  var orderId = String(payload.orderId || payload.eventId || "").trim();
  if (!orderId) {
    return jsonOutput({ success: false, recorded: false, error: "Missing order ID." });
  }

  ensureTrackingHeaders(sheet);
  var rowNumber = findOrderRow(sheet, orderId);
  if (rowNumber < 0) {
    return jsonOutput({ success: false, recorded: false, error: "Order ID was not found." });
  }

  return jsonOutput(readOrderTrackingStatus(sheet, rowNumber, orderId, false));
}

function doPost(e) {
  var lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var payload = JSON.parse(e.postData.contents);

    if (payload.action === "markTracking") {
      return handleTrackingStatusPost(payload, sheet);
    }
    if (payload.action === "getOrderStatus") {
      return handleOrderStatusPost(payload, sheet);
    }

    return handleOrderPost(payload, sheet);
  } catch (error) {
    return jsonOutput({
      success: false,
      recorded: false,
      error: String(error)
    });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}
