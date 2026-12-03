type SheetPurchaseOrder = {
  firstName: string;
  state: string;
  purchasedAt: string;
};

type AppsScriptResponse = {
  orders?: unknown;
};

const FOURTEEN_DAYS_MS = 14 * 24 * 60 * 60 * 1000;
const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function GET() {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const readToken = process.env.PURCHASE_NOTIFICATIONS_READ_TOKEN;

  if (!webhookUrl || !readToken) {
    return Response.json(
      { orders: [] },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const endpoint = new URL(webhookUrl);
    endpoint.searchParams.set("action", "recentOrders");
    endpoint.searchParams.set("token", readToken);

    const upstreamResponse = await fetch(endpoint, { cache: "no-store" });
    if (!upstreamResponse.ok) {
      return Response.json(
        { orders: [] },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    const payload = (await upstreamResponse.json()) as AppsScriptResponse;
    if (!Array.isArray(payload.orders)) {
      return Response.json(
        { orders: [] },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    const now = Date.now();
    const orders: SheetPurchaseOrder[] = payload.orders.flatMap((value) => {
      if (!isRecord(value)) return [];

      const firstName = value.firstName;
      const state = value.state;
      const purchasedAt = value.purchasedAt;

      if (
        typeof firstName !== "string" ||
        typeof state !== "string" ||
        typeof purchasedAt !== "string"
      ) {
        return [];
      }

      const timestamp = Date.parse(purchasedAt);
      const age = now - timestamp;
      if (
        !firstName.trim() ||
        !state.trim() ||
        !Number.isFinite(timestamp) ||
        age < 0 ||
        age > FOURTEEN_DAYS_MS
      ) {
        return [];
      }

      return [{
        firstName: firstName.trim(),
        state: state.trim(),
        purchasedAt: new Date(timestamp).toISOString(),
      }];
    });

    orders.sort(
      (left, right) =>
        Date.parse(right.purchasedAt) - Date.parse(left.purchasedAt)
    );

    return Response.json({ orders }, { headers: NO_STORE_HEADERS });
  } catch {
    return Response.json(
      { orders: [] },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
}