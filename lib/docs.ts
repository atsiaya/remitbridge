// Developer documentation content. One place to edit endpoints and samples.
// NOTE: this describes the proposed RemitBridge API. Align it with your backend
// before publishing, and keep `site.apiBaseUrl` pointing at the real host.

import { site } from "@/lib/site";

const B = site.apiBaseUrl;

export type Sample = { curl: string; node: string; python: string };

export type Param = { name: string; type: string; required?: boolean; desc: string };

export type Endpoint = {
  id: string;
  title: string;
  method: "GET" | "POST" | "DELETE";
  path: string;
  summary: string;
  params?: Param[];
  sample: Sample;
  response: string;
};

const nodeHead = `const API = "${B}";
const headers = {
  Authorization: \`Bearer \${process.env.REMITBRIDGE_KEY}\`,
  "Content-Type": "application/json",
};
`;

const pyHead = `import os, requests

API = "${B}"
H = {"Authorization": f"Bearer {os.environ['REMITBRIDGE_KEY']}"}
`;

export const endpoints: Endpoint[] = [
  {
    id: "rates",
    title: "Get rates",
    method: "GET",
    path: "/rates",
    summary:
      "Indicative mid-market rates from USD into a payout currency. Use a quote for the rate you will actually get.",
    params: [
      { name: "to", type: "string", required: true, desc: "Payout currency, e.g. KES, NGN, UGX." },
    ],
    sample: {
      curl: `curl "${B}/rates?to=KES" \\
  -H "Authorization: Bearer $REMITBRIDGE_KEY"`,
      node: `${nodeHead}
const res = await fetch(\`\${API}/rates?to=KES\`, { headers });
console.log(await res.json());`,
      python: `${pyHead}
r = requests.get(f"{API}/rates", params={"to": "KES"}, headers=H)
print(r.json())`,
    },
    response: `{
  "from": "USD",
  "to": "KES",
  "rate": "129.45",
  "as_of": "2026-12-03T07:00:00Z"
}`,
  },
  {
    id: "quotes",
    title: "Create a quote",
    method: "POST",
    path: "/quotes",
    summary:
      "Lock a rate and fee for a transfer. The quote is valid until expires_at. Amounts are integers in minor units (cents).",
    params: [
      { name: "amount", type: "integer", required: true, desc: "Amount to send in USD cents. 20000 = $200.00." },
      { name: "to_currency", type: "string", required: true, desc: "Payout currency, e.g. KES." },
    ],
    sample: {
      curl: `curl -X POST ${B}/quotes \\
  -H "Authorization: Bearer $REMITBRIDGE_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"amount": 20000, "to_currency": "KES"}'`,
      node: `${nodeHead}
const res = await fetch(\`\${API}/quotes\`, {
  method: "POST",
  headers,
  body: JSON.stringify({ amount: 20000, to_currency: "KES" }),
});
console.log(await res.json());`,
      python: `${pyHead}
r = requests.post(f"{API}/quotes", headers=H,
                  json={"amount": 20000, "to_currency": "KES"})
print(r.json())`,
    },
    response: `{
  "id": "qt_8f2k1",
  "amount": 20000,
  "fee": 240,
  "rate": "129.45",
  "recipient_gets": { "amount": 2557900, "currency": "KES" },
  "expires_at": "2026-12-03T07:15:00Z"
}`,
  },
  {
    id: "recipients",
    title: "Create a recipient",
    method: "POST",
    path: "/recipients",
    summary:
      "Save a mobile money number or bank account to pay. Recipients do not need a RemitBridge account.",
    params: [
      { name: "name", type: "string", required: true, desc: "Full name as on the account." },
      { name: "country", type: "string", required: true, desc: "ISO country code, e.g. KE." },
      { name: "method", type: "string", required: true, desc: "mobile_money or bank_account." },
      { name: "account", type: "string", required: true, desc: "Phone number in E.164 format, or bank account number." },
    ],
    sample: {
      curl: `curl -X POST ${B}/recipients \\
  -H "Authorization: Bearer $REMITBRIDGE_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Amina Otieno","country":"KE","method":"mobile_money","account":"+254700000000"}'`,
      node: `${nodeHead}
const res = await fetch(\`\${API}/recipients\`, {
  method: "POST",
  headers,
  body: JSON.stringify({
    name: "Amina Otieno",
    country: "KE",
    method: "mobile_money",
    account: "+254700000000",
  }),
});
console.log(await res.json());`,
      python: `${pyHead}
r = requests.post(f"{API}/recipients", headers=H, json={
    "name": "Amina Otieno", "country": "KE",
    "method": "mobile_money", "account": "+254700000000",
})
print(r.json())`,
    },
    response: `{
  "id": "rc_41ax9",
  "name": "Amina Otieno",
  "country": "KE",
  "method": "mobile_money"
}`,
  },
  {
    id: "transfers",
    title: "Create a transfer",
    method: "POST",
    path: "/transfers",
    summary:
      "Send money using a quote. Always send an Idempotency-Key so a retry never pays twice.",
    params: [
      { name: "quote_id", type: "string", required: true, desc: "A valid quote from POST /quotes." },
      { name: "recipient_id", type: "string", required: true, desc: "A recipient from POST /recipients." },
      { name: "reference", type: "string", desc: "Your own reference, up to 64 characters." },
    ],
    sample: {
      curl: `curl -X POST ${B}/transfers \\
  -H "Authorization: Bearer $REMITBRIDGE_KEY" \\
  -H "Idempotency-Key: order-1042" \\
  -H "Content-Type: application/json" \\
  -d '{"quote_id":"qt_8f2k1","recipient_id":"rc_41ax9","reference":"order-1042"}'`,
      node: `${nodeHead}
const res = await fetch(\`\${API}/transfers\`, {
  method: "POST",
  headers: { ...headers, "Idempotency-Key": "order-1042" },
  body: JSON.stringify({
    quote_id: "qt_8f2k1",
    recipient_id: "rc_41ax9",
    reference: "order-1042",
  }),
});
console.log(await res.json());`,
      python: `${pyHead}
r = requests.post(f"{API}/transfers",
                  headers={**H, "Idempotency-Key": "order-1042"},
                  json={"quote_id": "qt_8f2k1", "recipient_id": "rc_41ax9",
                        "reference": "order-1042"})
print(r.json())`,
    },
    response: `{
  "id": "tr_90d3q",
  "status": "processing",
  "amount": 20000,
  "fee": 240,
  "recipient_gets": { "amount": 2557900, "currency": "KES" },
  "reference": "order-1042"
}`,
  },
  {
    id: "transfer-status",
    title: "Retrieve a transfer",
    method: "GET",
    path: "/transfers/{id}",
    summary:
      "Check status. It moves from processing to completed, or to failed with a reason. Prefer webhooks over polling.",
    sample: {
      curl: `curl ${B}/transfers/tr_90d3q \\
  -H "Authorization: Bearer $REMITBRIDGE_KEY"`,
      node: `${nodeHead}
const res = await fetch(\`\${API}/transfers/tr_90d3q\`, { headers });
console.log(await res.json());`,
      python: `${pyHead}
r = requests.get(f"{API}/transfers/tr_90d3q", headers=H)
print(r.json())`,
    },
    response: `{
  "id": "tr_90d3q",
  "status": "completed",
  "completed_at": "2026-12-03T07:02:11Z"
}`,
  },
  {
    id: "balances",
    title: "Get balances",
    method: "GET",
    path: "/balances",
    summary: "Available balance of the account the key belongs to, in USD cents.",
    sample: {
      curl: `curl ${B}/balances \\
  -H "Authorization: Bearer $REMITBRIDGE_KEY"`,
      node: `${nodeHead}
const res = await fetch(\`\${API}/balances\`, { headers });
console.log(await res.json());`,
      python: `${pyHead}
print(requests.get(f"{API}/balances", headers=H).json())`,
    },
    response: `{
  "currency": "USD",
  "available": 248000,
  "pending": 0
}`,
  },
  {
    id: "cards",
    title: "Create a virtual card",
    method: "POST",
    path: "/cards",
    summary:
      "Issue a virtual USD card paid from the wallet balance. Full card details are returned once, on creation.",
    params: [
      { name: "label", type: "string", desc: "Your name for the card, e.g. Ads." },
      { name: "spend_limit", type: "integer", desc: "Monthly limit in USD cents." },
    ],
    sample: {
      curl: `curl -X POST ${B}/cards \\
  -H "Authorization: Bearer $REMITBRIDGE_KEY" \\
  -H "Idempotency-Key: card-ads-1" \\
  -H "Content-Type: application/json" \\
  -d '{"label":"Ads","spend_limit":50000}'`,
      node: `${nodeHead}
const res = await fetch(\`\${API}/cards\`, {
  method: "POST",
  headers: { ...headers, "Idempotency-Key": "card-ads-1" },
  body: JSON.stringify({ label: "Ads", spend_limit: 50000 }),
});
console.log(await res.json());`,
      python: `${pyHead}
r = requests.post(f"{API}/cards",
                  headers={**H, "Idempotency-Key": "card-ads-1"},
                  json={"label": "Ads", "spend_limit": 50000})
print(r.json())`,
    },
    response: `{
  "id": "cd_7m2pz",
  "label": "Ads",
  "status": "active",
  "last4": "4821",
  "spend_limit": 50000
}`,
  },
];

export const errorCodes: [string, string][] = [
  ["400", "The request is malformed or a parameter is invalid."],
  ["401", "The API key is missing or wrong."],
  ["402", "Not enough balance for this transfer or card."],
  ["404", "The object does not exist."],
  ["409", "The Idempotency-Key was reused with a different request."],
  ["422", "The quote expired or the recipient cannot be paid."],
  ["429", "Too many requests. Retry after the Retry-After seconds."],
  ["5xx", "Something failed on our side. Retry with the same Idempotency-Key."],
];

export const webhookEvents: [string, string][] = [
  ["transfer.processing", "We accepted the transfer and started the payout."],
  ["transfer.completed", "The recipient has been paid."],
  ["transfer.failed", "The payout failed. The payload includes a reason and the funds are returned."],
  ["balance.credited", "Cash arrived in the wallet."],
  ["card.created", "A virtual card was issued."],
];

export const webhookSample = {
  payload: `{
  "id": "evt_5p0wq",
  "type": "transfer.completed",
  "created": "2026-12-03T07:02:11Z",
  "data": { "id": "tr_90d3q", "status": "completed", "reference": "order-1042" }
}`,
  node: `import crypto from "node:crypto";
import express from "express";

const app = express();

// Verify against the RAW body, before any JSON parsing.
app.post("/webhooks/remitbridge", express.raw({ type: "application/json" }), (req, res) => {
  const signature = req.header("RemitBridge-Signature") ?? "";
  const expected = crypto
    .createHmac("sha256", process.env.REMITBRIDGE_WEBHOOK_SECRET)
    .update(req.body)
    .digest("hex");

  const ok =
    signature.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  if (!ok) return res.sendStatus(400);

  const event = JSON.parse(req.body.toString());
  // Handle event.type, then acknowledge quickly.
  res.sendStatus(200);
});`,
  python: `import hmac, hashlib, os
from flask import Flask, request, abort

app = Flask(__name__)

@app.post("/webhooks/remitbridge")
def webhook():
    raw = request.get_data()  # raw bytes, before JSON parsing
    expected = hmac.new(os.environ["REMITBRIDGE_WEBHOOK_SECRET"].encode(),
                        raw, hashlib.sha256).hexdigest()
    got = request.headers.get("RemitBridge-Signature", "")
    if not hmac.compare_digest(got, expected):
        abort(400)
    event = request.get_json()
    # Handle event["type"], then acknowledge quickly.
    return "", 200`,
};
