import React from 'react';
import { FileText, RefreshCw, ShieldCheck, Truck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function LegalPoliciesModal() {
  const { lang, t, activePolicyTab, setActivePolicyTab, activeShopConfig } = useStore();

  if (!activePolicyTab) return null;

  const shopName = t.brandName;
  const foot = activeShopConfig?.footer;
  const phone = foot?.phone || '+880 1700-202700';
  const email = foot?.email || 'support@akashshop.com';
  const address = foot?.address?.[lang] || 'Dhaka, Bangladesh';

  const tabs = [
    { id: 'refund', icon: RefreshCw, bn: 'রিটার্ন ও রিফান্ড নীতি', en: 'Return & Refund' },
    { id: 'delivery', icon: Truck, bn: 'ডেলিভারি নীতিমালা', en: 'Delivery Policy' },
    { id: 'privacy', icon: ShieldCheck, bn: 'গোপনীয়তা নীতি', en: 'Privacy Policy' },
    { id: 'terms', icon: FileText, bn: 'শর্তাবলী', en: 'Terms & Conditions' },
  ];

  const content = {
    refund: {
      title: lang === 'bn' ? 'রিটার্ন ও রিফান্ড নীতিমালা (Return & Refund Policy)' : 'Return & Refund Policy',
      points:
        lang === 'bn'
          ? [
              `১. ${shopName} থেকে ক্রয়কৃত কোনো পণ্য ত্রুটিপূর্ণ, ভুল বা ছাপা/প্যাকেজিংয়ে ক্ষতিগ্রস্ত হলে ডেলিভারি পাওয়ার ৭ দিনের মধ্যে রিটার্ন বা ফ্রি রিপ্লেসমেন্টের আবেদন করা যাবে।`,
              '২. ওপেন-বক্স ডেলিভারির ক্ষেত্রে ডেলিভারি ম্যানের সামনে পণ্য যাচাই করে নেওয়ার অনুরোধ করা হচ্ছে। সমস্যা থাকলে ডেলিভারি চার্জ ছাড়াই রিটার্ন করতে পারবেন।',
              '৩. রিটার্ন অনুমোদিত হওয়ার পর গ্রাহক চাইলে বিনামূল্যে নতুন পণ্য (Replacement) নিতে পারবেন অথবা সম্পূর্ণ টাকা ফেরত (Refund) নিতে পারবেন।',
              '৪. রিফান্ড প্রসেসিং সময়: ডিজিটাল পেমেন্ট (বিকাশ, নগদ, ভিসা/মাস্টারকার্ড, SSLCommerz) মাধ্যমে পরিশোধিত অর্ডারের রিফান্ড বাংলাদেশ ব্যাংকের ডিজিটাল কমার্স নির্দেশিকা অনুযায়ী ৭ থেকে ১০ কর্মদিবসের মধ্যে মূল পেমেন্ট মাধ্যমে ফেরত দেওয়া হয়।',
              `৫. রিটার্ন বা রিফান্ডের জন্য যোগাযোগ করুন: ${phone} অথবা ইমেইল করুন ${email} ঠিকানায় (অর্ডার আইডিসহ)।`,
            ]
          : [
              `1. Any damaged, defective, misprinted, or wrong item purchased from ${shopName} is eligible for a free replacement or return within 7 days of delivery.`,
              '2. Customers are encouraged to inspect items upon delivery. Defective items can be returned immediately without additional shipping fees.',
              '3. Once a return is approved and inspected, customers may choose an instant free replacement or a full refund.',
              '4. Refund Timeline: In compliance with Bangladesh Digital Commerce Guidelines & payment gateway policies (SSLCommerz / bKash / Nagad / Cards), approved refunds are processed back to the original payment method within 7–10 working days.',
              `5. To initiate a return or refund, contact our support desk at ${phone} or email ${email} with your Order ID.`,
            ],
    },
    delivery: {
      title: lang === 'bn' ? 'ডেলিভারি ও শিপিং নীতিমালা (Delivery Policy)' : 'Delivery & Shipping Policy',
      points:
        lang === 'bn'
          ? [
              '১. ঢাকা মেট্রো সিটির ভেতরে অর্ডার কনফার্মের ২৪–৪৮ ঘণ্টার মধ্যে হোম ডেলিভারি (চার্জ ৳৮০)।',
              '২. ঢাকার বাইরে সারাদেশের ৬৪ জেলায় ৪৮–৭২ ঘণ্টার মধ্যে Pathao, Steadfast ও RedX কুরিয়ারের মাধ্যমে ডেলিভারি (চার্জ ৳১৪০)।',
              '৩. ৳৫,০০০ বা তার বেশি অর্ডারে সারাদেশে সম্পূর্ণ ফ্রি এক্সপ্রেস ডেলিভারি।',
              '৪. অর্ডার কনফার্ম হওয়ার পর গ্রাহক অর্ডার আইডি দিয়ে আমাদের ওয়েবসাইটের "অর্ডার ট্র্যাক" অপশনে লাইভ ডেলিভারি অবস্থা দেখতে পারবেন।',
              '৫. প্রাকৃতিক দুর্যোগ, হরতাল বা কুরিয়ারের অনিবার্য কারণে ডেলিভারি সময় সামান্য পরিবর্তিত হলে গ্রাহককে SMS/ফোনে অগ্রিম জানানো হবে।',
            ]
          : [
              '1. Inside Dhaka City: Express home delivery within 24–48 hours (standard fee ৳80).',
              '2. Outside Dhaka (All 64 Districts): Reliable doorstep delivery within 48–72 hours via Pathao, Steadfast & RedX (standard fee ৳140).',
              '3. Free Nationwide Express Delivery automatically unlocks on eligible orders above ৳5,000.',
              '4. Customers receive a unique Order ID to monitor live delivery milestones anytime via our Order Tracker.',
              '5. In the event of unforeseen weather or logistics delays, our support team notifies buyers proactively by phone or SMS.',
            ],
    },
    privacy: {
      title: lang === 'bn' ? 'গোপনীয়তা নীতিমালা (Privacy Policy)' : 'Privacy Policy',
      points:
        lang === 'bn'
          ? [
              `১. ${shopName} গ্রাহকের ব্যক্তিগত তথ্যের (নাম, মোবাইল নম্বর, ঠিকানা, ইমেইল) সর্বোচ্চ গোপনীয়তা রক্ষা করে।`,
              '২. আপনার দেওয়া তথ্য শুধুমাত্র অর্ডার প্রসেসিং, কুরিয়ার ডেলিভারি, ইনভয়েস তৈরি ও কাস্টমার সাপোর্টের কাজে ব্যবহৃত হয়।',
              '৩. আমরা কখনোই গ্রাহকের মোবাইল নম্বর বা ব্যক্তিগত তথ্য তৃতীয় কোনো অপ্রাসঙ্গিক মার্কেটিং কোম্পানির কাছে বিক্রি বা শেয়ার করি না।',
              '৪. অনলাইন পেমেন্টের (বিকাশ, নগদ, কার্ড) পিন বা কার্ড নম্বর আমাদের সার্ভারে সংরক্ষণ করা হয় না — সব লেনদেন এনক্রিপ্টেড পেমেন্ট গেটওয়ের মাধ্যমে সম্পন্ন হয়।',
              `৫. আপনার ডেটা সংশোধন বা মুছে ফেলতে চাইলে আমাদের ইমেইল করুন: ${email}`,
            ]
          : [
              `1. ${shopName} respects and protects all customer personal information including name, phone number, delivery address, and email.`,
              '2. Collected details are used strictly for order fulfillment, courier dispatch, invoice generation, reward tracking, and customer support.',
              '3. We never sell, rent, or trade customer contact lists to unauthorized third parties.',
              '4. Payment credentials (bKash PIN, card CVV/numbers) are never stored on our servers—all digital payments are handled via encrypted PCI-DSS compliant gateways.',
              `5. You may request account data updates or deletion anytime by emailing ${email}.`,
            ],
    },
    terms: {
      title: lang === 'bn' ? 'ব্যবহারের শর্তাবলী (Terms & Conditions)' : 'Terms & Conditions',
      points:
        lang === 'bn'
          ? [
              `১. ${shopName} থেকে অর্ডার করার মাধ্যমে আপনি আমাদের ডেলিভারি, রিটার্ন ও গোপনীয়তা নীতিমালায় সম্মতি প্রদান করছেন।`,
              '২. ওয়েবসাইটে প্রদর্শিত সকল পণ্যের মূল্য বাংলাদেশি টাকায় (BDT) নির্ধারিত এবং স্টক সাপেক্ষে প্রযোজ্য।',
              '৩. ক্যাশ অন ডেলিভারি (COD) অর্ডারের ক্ষেত্রে কুরিয়ার ফ্রড-শিল্ড যাচাইয়ের মাধ্যমে অর্ডার কনফার্ম করা হয়। ভুয়া বা অসম্পূর্ণ ঠিকানার অর্ডার বাতিল করার অধিকার কর্তৃপক্ষ সংরক্ষণ করে।',
              '৪. কুপন কোড ও রিওয়ার্ড পয়েন্ট নির্ধারিত শর্ত সাপেক্ষে চেকআউটে প্রযোজ্য হবে।',
              `৫. ব্যবসায়িক ঠিকানা: ${address} • হটলাইন: ${phone} • ইমেইল: ${email}`,
            ]
          : [
              `1. By placing an order on ${shopName}, you agree to our Delivery, Return & Refund, and Privacy policies.`,
              '2. All displayed prices are in Bangladeshi Taka (BDT) and subject to live stock availability.',
              '3. Cash on Delivery (COD) orders are subject to phone/courier verification. We reserve the right to cancel fraudulent or incomplete orders.',
              '4. Promotional coupon codes and loyalty reward points apply according to campaign eligibility at checkout.',
              `5. Registered Business Address: ${address} • Support: ${phone} • Email: ${email}`,
            ],
    },
  };

  const active = content[activePolicyTab] || content.refund;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto"
      onClick={() => setActivePolicyTab(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl sm:rounded-3xl max-w-2xl w-full max-h-[90dvh] overflow-hidden shadow-2xl border border-orange-100 flex flex-col animate-fade-in-up"
      >
        {/* Header */}
        <div className="hero-coral-grid px-5 py-4 text-white flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/85">
              {shopName} • {lang === 'bn' ? 'অফিসিয়াল নীতিমালা' : 'Official Store Policies'}
            </p>
            <h2 className="text-base sm:text-lg font-extrabold mt-0.5">{active.title}</h2>
          </div>
          <button
            onClick={() => setActivePolicyTab(null)}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer shrink-0"
            aria-label="Close policy modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Policy Tabs */}
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {tabs.map((tb) => {
            const Icon = tb.icon;
            const isCurrent = activePolicyTab === tb.id;
            return (
              <button
                key={tb.id}
                onClick={() => setActivePolicyTab(tb.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-brand text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-brand hover:text-brand'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? tb.bn : tb.en}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3.5">
          {active.points.map((pt, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-[#FFF9F6] border border-orange-100/80 text-xs sm:text-sm text-slate-700 leading-relaxed"
            >
              {pt}
            </div>
          ))}

          <div className="pt-2 text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">
            <span>
              {lang === 'bn' ? 'সর্বশেষ আপডেট: ২০২৭ সংস্করণ' : 'Last updated: 2027 Edition'}
            </span>
            <span className="font-bold text-slate-700">
              {phone} • {email}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
