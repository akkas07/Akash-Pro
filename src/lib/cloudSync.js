/* ==================== ZERO-DEPENDENCY SUPABASE CLOUD SYNC ADAPTER ==================== */
// Automatically activates when VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY are set in .env

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '') || '';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '';

export const isCloudConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function getHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

export async function syncOrderToCloud(order, tenantId = 'tenant-main') {
  if (!isCloudConfigured || !order) return { ok: false, skipped: true };
  try {
    const payload = {
      id: order.id,
      tenant_id: tenantId,
      customer_name: order.customer?.name || 'Guest',
      customer_phone: order.customer?.phone || '',
      customer_email: order.customer?.email || '',
      customer_address: order.customer?.address || '',
      customer_city: order.customer?.city || 'dhaka',
      items: order.items || [],
      subtotal: Math.round(order.subtotal || 0),
      discount: Math.round(order.discount || 0),
      reward_discount: Math.round(order.rewardDiscount || 0),
      shipping: Math.round(order.shipping || 0),
      total: Math.round(order.total || 0),
      payment_method: order.paymentMethod || 'cod',
      payment_status: order.paymentMethod === 'cod' ? 'unpaid' : 'paid',
      trx_id: order.trxId || null,
      status_index: order.statusIndex || 0,
      promo_code: order.promoCode || null,
    };

    const res = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
      method: 'POST',
      headers: getHeaders({ Prefer: 'return=minimal' }),
      body: JSON.stringify(payload),
    });
    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, error: err?.message || 'Cloud sync failed' };
  }
}

export async function syncNewsletterToCloud(email, tenantId = 'tenant-main') {
  if (!isCloudConfigured || !email) return { ok: false, skipped: true };
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/newsletter_subscribers`, {
      method: 'POST',
      headers: getHeaders({ Prefer: 'return=minimal' }),
      body: JSON.stringify({ tenant_id: tenantId, email: email.trim().toLowerCase() }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

export async function fetchCloudOrders(tenantId = 'tenant-main') {
  if (!isCloudConfigured) return { ok: false, skipped: true, data: [] };
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/orders?tenant_id=eq.${encodeURIComponent(tenantId)}&order=created_at.desc&limit=100`,
      { headers: getHeaders() }
    );
    if (!res.ok) return { ok: false, data: [] };
    const rows = await res.json();
    return { ok: true, data: Array.isArray(rows) ? rows : [] };
  } catch {
    return { ok: false, data: [] };
  }
}

export async function bookSteadfastCourierApi(order) {
  try {
    const res = await fetch('/api/steadfast-book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        invoice: order.id,
        recipient_name: order.customer?.name,
        recipient_phone: order.customer?.phone,
        recipient_address: order.customer?.address,
        cod_amount: order.paymentMethod === 'cod' ? order.total : 0,
        note: `Akash Order ${order.id}`,
      }),
    });
    if (!res.ok) return { ok: false, status: res.status };
    const data = await res.json();
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err?.message };
  }
}
