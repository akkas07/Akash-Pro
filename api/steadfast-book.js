// Vercel Serverless Function: Steadfast Courier 1-Click Parcel Booking
// Set STEADFAST_API_KEY and STEADFAST_SECRET_KEY in Vercel Environment Variables

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const apiKey = process.env.STEADFAST_API_KEY;
  const secretKey = process.env.STEADFAST_SECRET_KEY;

  if (!apiKey || !secretKey) {
    return res.status(503).json({
      ok: false,
      configured: false,
      message: 'Steadfast API keys not configured yet in environment variables.',
    });
  }

  try {
    const { invoice, recipient_name, recipient_phone, recipient_address, cod_amount, note } = req.body || {};
    const resp = await fetch('https://portal.packzy.com/api/v1/create_order', {
      method: 'POST',
      headers: {
        'Api-Key': apiKey,
        'Secret-Key': secretKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        invoice: String(invoice || `AK-${Date.now()}`),
        recipient_name: recipient_name || 'Customer',
        recipient_phone: recipient_phone || '',
        recipient_address: recipient_address || '',
        cod_amount: Number(cod_amount || 0),
        note: note || '',
      }),
    });

    const data = await resp.json();
    return res.status(resp.ok ? 200 : 400).json({ ok: resp.ok, data });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err?.message || 'Steadfast booking failed' });
  }
}
