// Vercel Serverless Function: SSLCommerz Live/Sandbox Payment Session Initiator
// Set SSLCZ_STORE_ID, SSLCZ_STORE_PASSWD, SSLCZ_IS_LIVE in Vercel Environment Variables

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Method not allowed' });
  }

  const storeId = process.env.SSLCZ_STORE_ID;
  const storePasswd = process.env.SSLCZ_STORE_PASSWD;
  const isLive = process.env.SSLCZ_IS_LIVE === 'true';

  if (!storeId || !storePasswd) {
    return res.status(503).json({
      ok: false,
      configured: false,
      message: 'SSLCommerz credentials not configured yet in environment variables.',
    });
  }

  try {
    const { orderId, total, customer, productNames, originUrl } = req.body || {};
    const baseOrigin = originUrl || `https://${req.headers.host}`;
    const endpoint = isLive
      ? 'https://securepay.sslcommerz.com/gwprocess/v4/api.php'
      : 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php';

    const params = new URLSearchParams({
      store_id: storeId,
      store_passwd: storePasswd,
      total_amount: String(total || 0),
      currency: 'BDT',
      tran_id: orderId || `AK-${Date.now()}`,
      success_url: `${baseOrigin}/?payment=success&order=${encodeURIComponent(orderId || '')}`,
      fail_url: `${baseOrigin}/?payment=failed&order=${encodeURIComponent(orderId || '')}`,
      cancel_url: `${baseOrigin}/?payment=cancelled&order=${encodeURIComponent(orderId || '')}`,
      ipn_url: `${baseOrigin}/api/sslcommerz-ipn`,
      shipping_method: 'Courier',
      product_name: (productNames || 'Akash Store Order').slice(0, 200),
      product_category: 'Ecommerce',
      product_profile: 'general',
      cus_name: customer?.name || 'Customer',
      cus_email: customer?.email || 'customer@akashshop.com',
      cus_add1: customer?.address || 'Dhaka',
      cus_city: customer?.city === 'outside' ? 'Chattogram' : 'Dhaka',
      cus_country: 'Bangladesh',
      cus_phone: customer?.phone || '01700000000',
    });

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    const data = await resp.json();

    if (data?.status === 'SUCCESS' && data?.GatewayPageURL) {
      return res.status(200).json({ ok: true, gatewayUrl: data.GatewayPageURL });
    }
    return res.status(400).json({ ok: false, message: data?.failedreason || 'SSLCommerz init failed' });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err?.message || 'Internal error' });
  }
}
