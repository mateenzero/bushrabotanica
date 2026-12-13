// Bushra Botanica · Razorpay order creator (for full online payments later)
// Works as a Netlify Function at /.netlify/functions/create-order
// Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Netlify > Site settings > Environment variables.
// Prices are fixed here on the server so nobody can change them in the browser.
// Keep them in sync with js/config.js.
const PRICES = { "hibiscus-100": 199, "hibiscus-200": 349 };

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };
  let body;
  try { body = JSON.parse(event.body || "{}"); } catch { return { statusCode: 400, body: "Bad JSON" }; }
  const items = Array.isArray(body.items) ? body.items : [];
  let rupees = 0;
  for (const it of items) {
    const price = PRICES[it.id];
    const qty = Math.floor(Number(it.qty));
    if (!price || !(qty > 0 && qty <= 50)) return { statusCode: 400, body: "Bad item" };
    rupees += price * qty;
  }
  if (rupees <= 0) return { statusCode: 400, body: "Empty cart" };

  const auth = Buffer.from(process.env.RAZORPAY_KEY_ID + ":" + process.env.RAZORPAY_KEY_SECRET).toString("base64");
  const c = body.customer || {};
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Basic " + auth },
    body: JSON.stringify({
      amount: rupees * 100, currency: "INR", receipt: "bb_" + Date.now(),
      notes: { name: String(c.name || "").slice(0, 100), phone: String(c.phone || "").slice(0, 20),
               address: String((c.address || "") + " " + (c.pin || "")).slice(0, 250),
               items: items.map(i => i.id + " x" + i.qty).join(", ") }
    })
  });
  const order = await res.json();
  if (!res.ok) return { statusCode: 502, body: "Could not create order" };
  return { statusCode: 200, headers: { "Content-Type": "application/json" },
           body: JSON.stringify({ id: order.id, amount: order.amount, currency: order.currency }) };
};
