// Vercel Serverless Function: Bangladesh Bulk SMS Order Confirmation & OTP Sender
// Works with BulkSMSBD (set BULKSMS_API_KEY and BULKSMS_SENDER_ID in Vercel Environment Variables)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const apiKey = process.env.BULKSMS_API_KEY;
  const senderId = process.env.BULKSMS_SENDER_ID;

  if (!apiKey || !senderId) {
    return res.status(503).json({
      ok: false,
      configured: false,
      message: 'BulkSMSBD API credentials not configured yet.',
    });
  }

  try {
    const { phone, message } = req.body || {};
    const cleanPhone = String(phone || '').replace(/[^\d]/g, '');
    const number = cleanPhone.startsWith('880')
      ? cleanPhone
      : cleanPhone.startsWith('0')
        ? `88${cleanPhone}`
        : `880${cleanPhone}`;

    const url = `https://bulksmsbd.net/api/smsapi?api_key=${encodeURIComponent(apiKey)}&type=text&number=${encodeURIComponent(number)}&senderid=${encodeURIComponent(senderId)}&message=${encodeURIComponent(message || '')}`;
    const resp = await fetch(url);
    const data = await resp.json().catch(() => ({}));
    return res.status(resp.ok ? 200 : 400).json({ ok: resp.ok, data });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err?.message || 'SMS send failed' });
  }
}
