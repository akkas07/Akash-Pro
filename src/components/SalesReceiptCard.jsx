import React, { useEffect, useRef, useState } from 'react';
import { Download, Globe, Printer, Sparkles } from 'lucide-react';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toBnDigits(str) {
  return String(str).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function formatReceiptAmount(amount, lang = 'bn', withSymbol = false) {
  const safe = Math.max(0, Number(amount) || 0);
  const formatted = safe.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const localized = lang === 'bn' ? toBnDigits(formatted) : formatted;
  return withSymbol ? `৳${localized}` : localized;
}

function formatReceiptDate(isoString, lang = 'bn') {
  const d = new Date(isoString || Date.now());
  const pad = (n) => String(n).padStart(2, '0');
  const raw = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  return lang === 'bn' ? toBnDigits(raw) : raw;
}

const BN_0_99 = [
  'শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়',
  'দশ', 'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো', 'ষোলো', 'সতেরো', 'আঠারো', 'উনিশ',
  'বিশ', 'একুশ', 'বাইশ', 'তেইশ', 'চব্বিশ', 'পঁচিশ', 'ছাব্বিশ', 'সাতাশ', 'আটাশ', 'ঊনত্রিশ',
  'ত্রিশ', 'একত্রিশ', 'বত্রিশ', 'তেত্রিশ', 'চৌত্রিশ', 'পঁয়ত্রিশ', 'ছত্রিশ', 'সাঁইত্রিশ', 'আটত্রিশ', 'ঊনচল্লিশ',
  'চল্লিশ', 'একচল্লিশ', 'বিয়াল্লিশ', 'তেতাল্লিশ', 'চুয়াল্লিশ', 'পঁয়তাল্লিশ', 'ছেচল্লিশ', 'সাতচল্লিশ', 'আটচল্লিশ', 'ঊনপঞ্চাশ',
  'পঞ্চাশ', 'একান্ন', 'বাহান্ন', 'তিপ্পান্ন', 'চুয়ান্ন', 'পঞ্চান্ন', 'ছাপ্পান্ন', 'সাতান্ন', 'আটান্ন', 'ঊনষাট',
  'ষাট', 'একষট্টি', 'বাষট্টি', 'তেষট্টি', 'চৌষট্টি', 'পঁয়ষট্টি', 'ছেষট্টি', 'সাতষট্টি', 'আটষট্টি', 'ঊনসত্তর',
  'সত্তর', 'একাত্তর', 'বাহাত্তর', 'তিয়াত্তর', 'চুয়াত্তর', 'পঁচাত্তর', 'ছিয়াত্তর', 'সাতাত্তর', 'আটাত্তর', 'ঊনআশি',
  'আশি', 'একাশি', 'বিরাশি', 'তিরাশি', 'চুরাশি', 'পঁচাশি', 'ছিয়াশি', 'সাতাশি', 'আটাশি', 'ঊননব্বই',
  'নব্বই', 'একানব্বই', 'বিরানব্বই', 'তিরানব্বই', 'চুরানব্বই', 'পঁচানব্বই', 'ছিয়ানব্বই', 'সাতানব্বই', 'আটানব্বই', 'নিরানব্বই',
];

function numberToBanglaWords(num) {
  let n = Math.round(Math.max(0, Number(num) || 0));
  if (n === 0) return 'শূন্য টাকা মাত্র';
  const parts = [];
  if (n >= 10000000) {
    parts.push(`${BN_0_99[Math.floor(n / 10000000) % 100]} কোটি`);
    n %= 10000000;
  }
  if (n >= 100000) {
    parts.push(`${BN_0_99[Math.floor(n / 100000)]} লক্ষ`);
    n %= 100000;
  }
  if (n >= 1000) {
    parts.push(`${BN_0_99[Math.floor(n / 1000)]} হাজার`);
    n %= 1000;
  }
  if (n >= 100) {
    parts.push(`${BN_0_99[Math.floor(n / 100)]} শত`);
    n %= 100;
  }
  if (n > 0) parts.push(BN_0_99[n]);
  return `${parts.join(' ')} টাকা মাত্র`;
}

const EN_ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const EN_TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function enBelow100(n) {
  if (n < 20) return EN_ONES[n];
  return `${EN_TENS[Math.floor(n / 10)]}${n % 10 ? ' ' + EN_ONES[n % 10] : ''}`;
}

function numberToEnglishWords(num) {
  let n = Math.round(Math.max(0, Number(num) || 0));
  if (n === 0) return 'Zero Taka Only';
  const parts = [];
  if (n >= 100000) {
    parts.push(`${enBelow100(Math.floor(n / 100000))} Lakh`);
    n %= 100000;
  }
  if (n >= 1000) {
    parts.push(`${enBelow100(Math.floor(n / 1000))} Thousand`);
    n %= 1000;
  }
  if (n >= 100) {
    parts.push(`${EN_ONES[Math.floor(n / 100)]} Hundred`);
    n %= 100;
  }
  if (n > 0) parts.push(enBelow100(n));
  return `${parts.join(' ')} Taka Only`;
}

function ReceiptBarcode({ code }) {
  const text = String(code || 'AK-2027-0001');
  const bars = [];
  let x = 8;

  [2, 1, 1, 2, 1].forEach((w, idx) => {
    if (idx % 2 === 0) bars.push({ x, w });
    x += w;
  });

  for (let i = 0; i < text.length; i += 1) {
    const c = text.charCodeAt(i);
    const pattern = [
      (c % 3) + 1,
      ((c >> 1) % 2) + 1,
      ((c >> 2) % 3) + 1,
      ((c >> 3) % 2) + 1,
      ((c >> 4) % 2) + 1,
      1,
    ];
    pattern.forEach((w, idx) => {
      if (idx % 2 === 0) bars.push({ x, w });
      x += w;
    });
  }

  [2, 1, 1, 2].forEach((w, idx) => {
    if (idx % 2 === 0) bars.push({ x, w });
    x += w;
  });

  const totalW = x + 8;

  return (
    <div className="flex flex-col items-center pt-1">
      <svg
        viewBox={`0 0 ${totalW} 46`}
        className="w-full max-w-[260px] h-12"
        aria-label={`Barcode ${text}`}
      >
        {bars.map((b, i) => (
          <rect key={i} x={b.x} y="2" width={b.w} height="42" fill="#0f172a" />
        ))}
      </svg>
      <p className="text-[12px] font-mono tracking-wider text-slate-800 mt-0.5">{text}</p>
    </div>
  );
}

export default function SalesReceiptCard({
  order,
  lang = 'bn',
  brandName,
  phone,
  address,
}) {
  const [receiptLang, setReceiptLang] = useState(lang);
  const receiptRef = useRef(null);

  useEffect(() => {
    setReceiptLang(lang);
  }, [lang]);

  if (!order) return null;

  const isBn = receiptLang === 'bn';
  const displayBrand = isBn ? 'আকাশ গ্যাজেট হাউস' : 'Akash Gadget House';
  const displayPhone = isBn ? '+৮৮০ ১৭০০-২০২৭০০' : '+880 1700-202700';
  const displayAddress = isBn ? 'বাড়ি ৪২, রোড ১১, বনানী, ঢাকা-১২১৩' : 'House 42, Road 11, Banani, Dhaka-1213';
  const finalBrand = brandName && ((isBn && /[\u0980-\u09FF]/.test(brandName)) || (!isBn && !/[\u0980-\u09FF]/.test(brandName)))
    ? brandName
    : displayBrand;

  const totalDiscount = (Number(order.discount) || 0) + (Number(order.redeemedPoints) || 0);
  const paymentLabelBn = {
    cod: 'ক্যাশ অন ডেলিভারি',
    bkash: 'বিকাশ গ্রহণ',
    nagad: 'নগদ গ্রহণ',
    card: 'কার্ড গ্রহণ',
  };
  const paymentLabelEn = {
    cod: 'Cash on Delivery',
    bkash: 'bKash Paid',
    nagad: 'Nagad Paid',
    card: 'Card Paid',
  };

  const payLabel = isBn
    ? paymentLabelBn[order.paymentMethod] || 'নগদ গ্রহণ'
    : paymentLabelEn[order.paymentMethod] || 'Cash Paid';

  const words = isBn ? numberToBanglaWords(order.total) : numberToEnglishWords(order.total);

  // Download standalone printable HTML receipt in chosen language (Bangla or English)
  const handleDownloadInvoice = () => {
    const htmlContent = `<!doctype html>
<html lang="${receiptLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${finalBrand} - ${order.id}</title>
<link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet" />
<style>
  body { font-family: 'Plus Jakarta Sans','Hind Siliguri',sans-serif; background:#f8fafc; margin:0; padding:24px; color:#0f172a; }
  .sheet { max-width:380px; margin:0 auto; background:#fff; padding:24px; border:1px solid #e2e8f0; border-radius:12px; }
  .center { text-align:center; }
  .row { display:flex; justify-content:space-between; gap:8px; margin:5px 0; font-size:13px; }
  .dash { border-top:1px dashed #94a3b8; margin:12px 0; }
  .solid { border-top:2px solid #0f172a; margin:10px 0; }
  .bold { font-weight:700; }
  .total { font-size:16px; font-weight:800; }
  .muted { color:#475569; font-size:12px; }
  .item { margin-bottom:9px; }
  @media print { body { background:#fff; padding:0; } .sheet { border:none; } }
</style>
</head>
<body>
<div class="sheet">
  <div class="center">
    <h2 style="margin:0 0 4px 0;font-size:20px;font-weight:800;">${finalBrand}</h2>
    <div class="muted">Main Branch<br/>${displayPhone}<br/>${displayAddress}</div>
    <h3 style="margin:14px 0 10px 0;font-size:16px;">${isBn ? 'বিক্রয় রসিদ' : 'Sales Receipt'}</h3>
  </div>
  <div class="row"><span class="muted">${isBn ? 'রসিদ নং' : 'Receipt No'}</span><span class="bold">${order.id}</span></div>
  <div class="row"><span class="muted">${isBn ? 'তারিখ' : 'Date'}</span><span>${formatReceiptDate(order.createdAt, receiptLang)}</span></div>
  <div class="row"><span class="muted">${isBn ? 'শাখা' : 'Branch'}</span><span>Main Branch</span></div>
  <div class="row"><span class="muted">${isBn ? 'কাউন্টার' : 'Counter'}</span><span>Main Counter</span></div>
  <div class="row"><span class="muted">${isBn ? 'গ্রাহক' : 'Customer'}</span><span class="bold">${order.customer?.name || ''}</span></div>
  ${order.customer?.phone ? `<div class="row"><span class="muted">${isBn ? 'মোবাইল' : 'Phone'}</span><span>${isBn ? toBnDigits(order.customer.phone) : order.customer.phone}</span></div>` : ''}
  <div class="dash"></div>
  <div class="row bold"><span>${isBn ? 'পণ্য' : 'Item'}</span><span>${isBn ? 'টাকা' : 'Amount'}</span></div>
  ${(order.items || [])
    .map(
      (item) => `<div class="item">
    <div class="bold" style="font-size:13px;">${item.name?.[receiptLang] || item.name?.bn || item.name?.en}</div>
    <div class="row"><span>${isBn ? `${toBnDigits(item.quantity)} পিস × ${formatReceiptAmount(item.price, 'bn')}` : `${item.quantity} pcs × ${formatReceiptAmount(item.price, 'en')}`}</span><span>${formatReceiptAmount(item.price * item.quantity, receiptLang)}</span></div>
  </div>`
    )
    .join('')}
  <div class="dash"></div>
  <div class="row"><span>${isBn ? 'উপমোট' : 'Subtotal'}</span><span>${formatReceiptAmount(order.subtotal, receiptLang)}</span></div>
  ${totalDiscount > 0 ? `<div class="row"><span>${isBn ? 'ছাড়' : 'Discount'}</span><span>-${formatReceiptAmount(totalDiscount, receiptLang)}</span></div>` : ''}
  ${Number(order.shipping) > 0 ? `<div class="row"><span>${isBn ? 'ডেলিভারি' : 'Delivery'}</span><span>${formatReceiptAmount(order.shipping, receiptLang)}</span></div>` : ''}
  <div class="solid"></div>
  <div class="row total"><span>${isBn ? 'সর্বমোট' : 'Total'}</span><span>${formatReceiptAmount(order.total, receiptLang, true)}</span></div>
  <div class="row"><span>${payLabel}</span><span>${formatReceiptAmount(order.total, receiptLang, true)}</span></div>
  ${order.earnedPoints > 0 ? `<div class="row" style="color:#047857;font-weight:700;font-size:12px;"><span>${isBn ? 'রিওয়ার্ড পয়েন্ট যোগ' : 'Reward Earned'}</span><span>+${isBn ? toBnDigits(order.earnedPoints) : order.earnedPoints} ${isBn ? 'পয়েন্ট' : 'pts'}</span></div>` : ''}
  <p style="font-size:12px;margin:12px 0;"><strong>${isBn ? 'কথায়:' : 'In words:'}</strong> ${words}</p>
  <div class="center muted" style="margin-top:14px;line-height:1.6;">
    ${
      isBn
        ? `<strong>${finalBrand}-এর প্রতি আপনার আস্থার জন্য আন্তরিক কৃতজ্ঞতা।</strong><br/>১০০% আসল পণ্যের নিশ্চয়তা • ১২ মাসের অফিসিয়াল ওয়ারেন্টি • ৭ দিনের সহজ রিটার্ন।<br/>আবারও আপনার সেবা করার অপেক্ষায় রইলাম — শুভকামনা নিরন্তর!`
        : `<strong>Thank you for trusting ${finalBrand} with your smart upgrade.</strong><br/>100% Authentic Quality • 12-Month Official Warranty • 7-Day Easy Returns.<br/>We look forward to serving you again — stay smart, stay ahead!`
    }
  </div>
  <div class="center" style="margin-top:10px;font-family:monospace;font-size:12px;letter-spacing:2px;">||| || ||| || |||| ||| ||<br/>${order.id}</div>
</div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice-${order.id}-${receiptLang}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3 w-full max-w-[390px] mx-auto">
      {/* Compact Language Switcher & Download/Print Controls (Hidden on Print) */}
      <div className="no-print bg-white border border-slate-200 rounded-2xl p-2.5 flex flex-wrap items-center justify-between gap-2 shadow-xs">
        <div className="inline-flex items-center p-0.5 rounded-full bg-slate-100 text-[11px] font-extrabold">
          <button
            type="button"
            onClick={() => setReceiptLang('bn')}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full transition-all cursor-pointer ${
              isBn ? 'bg-brand text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Globe className="w-3 h-3" />
            <span>বাংলা</span>
          </button>
          <button
            type="button"
            onClick={() => setReceiptLang('en')}
            className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
              !isBn ? 'bg-brand text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            English
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleDownloadInvoice}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold cursor-pointer transition-colors"
            title={isBn ? 'রসিদ ডাউনলোড করুন' : 'Download Receipt'}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isBn ? 'ডাউনলোড' : 'Download'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-950 hover:bg-brand text-white text-[11px] font-extrabold cursor-pointer transition-colors"
            title={isBn ? 'প্রিন্ট / PDF সেভ' : 'Print / Save PDF'}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{isBn ? 'প্রিন্ট / PDF' : 'Print / PDF'}</span>
          </button>
        </div>
      </div>

      {/* Clean 1-Page POS Sales Receipt */}
      <div
        ref={receiptRef}
        className="print-receipt-sheet bg-white text-slate-950 w-full px-6 py-7 shadow-xl border border-slate-200/90 rounded-xl"
      >
        {/* Centered Brand Logo & Store Header */}
        <div className="text-center space-y-1">
          <div
            className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center text-white shadow-sm mb-2"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-950">{finalBrand}</h1>
          <p className="text-xs text-slate-600 font-medium">Main Branch</p>
          <p className="text-xs text-slate-700 font-medium">{phone && ((isBn && /[০-৯]/.test(phone)) || (!isBn && !/[০-৯]/.test(phone))) ? phone : displayPhone}</p>
          <p className="text-xs text-slate-600">{address && ((isBn && /[\u0980-\u09FF]/.test(address)) || (!isBn && !/[\u0980-\u09FF]/.test(address))) ? address : displayAddress}</p>
        </div>

        {/* Receipt Title */}
        <h2 className="text-center text-base font-extrabold text-slate-950 mt-4 mb-3">
          {isBn ? 'বিক্রয় রসিদ' : 'Sales Receipt'}
        </h2>

        {/* Clean Meta Rows */}
        <div className="space-y-1.5 text-[13px] text-slate-800">
          <div className="flex justify-between gap-2">
            <span className="text-slate-600">{isBn ? 'রসিদ নং' : 'Receipt No'}</span>
            <span className="font-mono font-semibold text-slate-950">{order.id}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-600">{isBn ? 'তারিখ' : 'Date'}</span>
            <span className="font-medium text-slate-900">
              {formatReceiptDate(order.createdAt, receiptLang)}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-600">{isBn ? 'শাখা' : 'Branch'}</span>
            <span className="font-medium text-slate-900">Main Branch</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-600">{isBn ? 'কাউন্টার' : 'Counter'}</span>
            <span className="font-medium text-slate-900">Main Counter</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-slate-600">{isBn ? 'গ্রাহক' : 'Customer'}</span>
            <span className="font-semibold text-slate-950 text-right">{order.customer?.name}</span>
          </div>
          {order.customer?.phone && (
            <div className="flex justify-between gap-2">
              <span className="text-slate-600">{isBn ? 'মোবাইল' : 'Phone'}</span>
              <span className="font-medium text-slate-900">
                {isBn ? toBnDigits(order.customer.phone) : order.customer.phone}
              </span>
            </div>
          )}
        </div>

        <div className="border-t border-dashed border-slate-400 my-3.5" />

        {/* Items Header */}
        <div className="flex justify-between text-[13px] font-extrabold text-slate-950 mb-2">
          <span>{isBn ? 'পণ্য' : 'Item'}</span>
          <span>{isBn ? 'টাকা' : 'Amount'}</span>
        </div>

        {/* Items List */}
        <div className="space-y-2.5 text-[13px]">
          {(order.items || []).map((item, idx) => (
            <div key={idx} className="space-y-0.5">
              <p className="font-semibold text-slate-900 leading-snug">
                {item.name?.[receiptLang] || item.name?.bn || item.name?.en}
              </p>
              <div className="flex justify-between text-slate-700">
                <span>
                  {isBn
                    ? `${toBnDigits(item.quantity)} পিস × ${formatReceiptAmount(item.price, 'bn')}`
                    : `${item.quantity} pcs × ${formatReceiptAmount(item.price, 'en')}`}
                </span>
                <span className="font-medium text-slate-900">
                  {formatReceiptAmount(item.price * item.quantity, receiptLang)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-dashed border-slate-400 my-3.5" />

        {/* Subtotal / Discount / Delivery */}
        <div className="space-y-1.5 text-[13px] text-slate-800">
          <div className="flex justify-between">
            <span>{isBn ? 'উপমোট' : 'Subtotal'}</span>
            <span>{formatReceiptAmount(order.subtotal, receiptLang)}</span>
          </div>

          {totalDiscount > 0 && (
            <div className="flex justify-between">
              <span>{isBn ? 'ছাড়' : 'Discount'}</span>
              <span>-{formatReceiptAmount(totalDiscount, receiptLang)}</span>
            </div>
          )}

          {Number(order.shipping) > 0 && (
            <div className="flex justify-between">
              <span>{isBn ? 'ডেলিভারি' : 'Delivery'}</span>
              <span>{formatReceiptAmount(order.shipping, receiptLang)}</span>
            </div>
          )}
        </div>

        <div className="border-t-2 border-slate-900 my-3" />

        {/* Grand Total & Payment */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-base font-extrabold text-slate-950">
            <span>{isBn ? 'সর্বমোট' : 'Total'}</span>
            <span>{formatReceiptAmount(order.total, receiptLang, true)}</span>
          </div>

          <div className="flex justify-between text-[13px] text-slate-800">
            <span>{payLabel}</span>
            <span>{formatReceiptAmount(order.total, receiptLang, true)}</span>
          </div>

          {order.earnedPoints > 0 && (
            <div className="flex justify-between text-xs font-semibold text-emerald-700">
              <span>{isBn ? 'রিওয়ার্ড পয়েন্ট যোগ' : 'Reward Earned'}</span>
              <span>
                +{isBn ? toBnDigits(order.earnedPoints) : order.earnedPoints}{' '}
                {isBn ? 'পয়েন্ট' : 'pts'}
              </span>
            </div>
          )}
        </div>

        {/* Amount in Words */}
        <p className="text-xs text-slate-800 mt-3 leading-relaxed">
          <span className="font-semibold">{isBn ? 'কথায়:' : 'In words:'}</span> {words}
        </p>

        {/* Warm Heartfelt Closing Message */}
        <div className="text-center text-xs text-slate-700 mt-4 mb-3 pt-3 border-t border-dashed border-slate-300 space-y-1 leading-relaxed">
          <p className="font-bold text-slate-900">
            {isBn
              ? `${finalBrand}-এর প্রতি আপনার আস্থার জন্য আন্তরিক কৃতজ্ঞতা।`
              : `Thank you for trusting ${finalBrand} with your smart upgrade.`}
          </p>
          <p className="text-[11px] text-slate-600">
            {isBn
              ? '১০০% আসল পণ্যের নিশ্চয়তা • ১২ মাসের অফিসিয়াল ওয়ারেন্টি • ৭ দিনের সহজ রিটার্ন।'
              : '100% Authentic Quality • 12-Month Official Warranty • 7-Day Easy Returns.'}
          </p>
          <p className="text-[11px] font-semibold text-slate-800">
            {isBn
              ? 'আবারও আপনার সেবা করার অপেক্ষায় রইলাম — শুভকামনা নিরন্তর!'
              : 'We look forward to serving you again — stay smart, stay ahead!'}
          </p>
        </div>

        {/* Crisp Barcode */}
        <ReceiptBarcode code={order.id} />
      </div>
    </div>
  );
}
