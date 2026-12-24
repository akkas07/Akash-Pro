/* ==================== META PIXEL, GA4 TRACKING, WHATSAPP ORDER & CSV EXPORT ==================== */

let pixelBootedId = null;
let gaBootedId = null;

export function initMarketingTrackers({ metaPixelId, ga4Id } = {}) {
  if (typeof window === 'undefined') return;

  const pxId = (metaPixelId || import.meta.env.VITE_META_PIXEL_ID || '').trim();
  const gaId = (ga4Id || import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim();

  // Meta Pixel Bootstrap
  if (pxId && pixelBootedId !== pxId) {
    pixelBootedId = pxId;
    if (!window.fbq) {
      /* eslint-disable */
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
    }
    try {
      window.fbq('init', pxId);
      window.fbq('track', 'PageView');
    } catch {
      // Ignore blocked third-party script errors
    }
  }

  // Google Analytics 4 Bootstrap
  if (gaId && gaBootedId !== gaId) {
    gaBootedId = gaId;
    if (!document.querySelector(`script[data-ga4="${gaId}"]`)) {
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      s.setAttribute('data-ga4', gaId);
      document.head.appendChild(s);
    }
    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag() {
        window.dataLayer.push(arguments);
      };
    window.gtag('js', new Date());
    window.gtag('config', gaId);
  }
}

export function trackCommerceEvent(eventName, payload = {}) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.fbq === 'function') {
      const fbMap = {
        view_item: 'ViewContent',
        add_to_cart: 'AddToCart',
        begin_checkout: 'InitiateCheckout',
        purchase: 'Purchase',
      };
      const fbEvent = fbMap[eventName];
      if (fbEvent) {
        window.fbq('track', fbEvent, {
          currency: 'BDT',
          value: Number(payload.value || 0),
          content_ids: payload.content_ids || [],
          content_name: payload.content_name || '',
          content_type: 'product',
        });
      }
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        currency: 'BDT',
        value: Number(payload.value || 0),
        ...payload,
      });
    }
  } catch {
    // Non-blocking analytics
  }
}

export function buildWhatsAppOrderUrl({ phone, product, qty = 1, variant, shopName, productUrl, lang = 'bn' }) {
  const cleanDigits = String(phone || '8801711505050').replace(/[^\d]/g, '');
  const normalizedPhone = cleanDigits.startsWith('0')
    ? `88${cleanDigits}`
    : cleanDigits.startsWith('880')
      ? cleanDigits
      : `880${cleanDigits}`;

  const title = product?.name?.[lang] || product?.name?.bn || 'Product';
  const variantText = variant?.name?.[lang] ? ` (${variant.name[lang]})` : '';
  const total = (product?.price || 0) * qty;

  const message =
    lang === 'bn'
      ? `আসসালামু আলাইকুম ${shopName || 'আকাশ শপ'}!\nআমি নিচের পণ্যটি অর্ডার করতে চাই:\n\n• পণ্য: ${title}${variantText}\n• পরিমাণ: ${qty}টি\n• মোট মূল্য: ৳${total}\n• লিংক: ${productUrl || window.location.href}\n\nআমার নাম ও ঠিকানা:`
      : `Hello ${shopName || 'Akash Shop'}!\nI would like to order:\n\n• Product: ${title}${variantText}\n• Qty: ${qty}\n• Total: ৳${total}\n• Link: ${productUrl || window.location.href}\n\nMy Name & Delivery Address:`;

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

export function exportOrdersToCsv(orders = [], filename = 'akash-orders-export.csv') {
  const headers = [
    'Order ID',
    'Date',
    'Customer Name',
    'Phone',
    'City',
    'Address',
    'Items',
    'Payment Method',
    'Subtotal',
    'Discount',
    'Shipping',
    'COD / Total (BDT)',
    'Status Step',
  ];

  const escapeCsv = (val) => {
    const s = String(val ?? '').replace(/"/g, '""');
    return `"${s}"`;
  };

  const rows = orders.map((o) => {
    const itemsStr = (o.items || [])
      .map((i) => `${i.name?.bn || i.name?.en || i.id} x${i.quantity}`)
      .join(' | ');
    return [
      o.id,
      o.createdAt || '',
      o.customer?.name || '',
      o.customer?.phone || '',
      o.customer?.city || '',
      o.customer?.address || '',
      itemsStr,
      (o.paymentMethod || 'cod').toUpperCase(),
      o.subtotal || 0,
      (o.discount || 0) + (o.rewardDiscount || 0),
      o.shipping || 0,
      o.total || 0,
      o.statusIndex ?? 0,
    ]
      .map(escapeCsv)
      .join(',');
  });

  // UTF-8 BOM so Microsoft Excel displays Bangla cleanly without garbled characters
  const csvContent = `\uFEFF${headers.map(escapeCsv).join(',')}\n${rows.join('\n')}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
