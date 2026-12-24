# Akash Pro 2027 — Production Business Launch Guide (বাংলা + English)

সব টেকনিক্যাল কোড (স্টোরফ্রন্ট, ক্লাউড ডাটাবেস স্কিমা, SSLCommerz/Steadfast/BulkSMS Serverless API, Meta Pixel/GA4, WhatsApp Direct Order, CSV Export এবং লিগ্যাল পলিসি পেজ) তৈরি করা আছে। ব্যবসা লাইভ করার জন্য আপনাকে শুধু নিচের ৫টি ধাপ সম্পন্ন করতে হবে:

---

## Step 1: Supabase ফ্রি ক্লাউড ডাটাবেস কানেক্ট (৫ মিনিট)
1. [https://supabase.com](https://supabase.com)-এ ফ্রি অ্যাকাউন্ট খুলে একটি নতুন প্রজেক্ট তৈরি করুন।
2. Supabase Dashboard → **SQL Editor** → **New Query**-তে গিয়ে এই প্রজেক্টের `supabase/schema.sql` ফাইলটি কপি-পেস্ট করে **Run** চাপুন।
3. **Project Settings → API** থেকে নিচের দুটি মান কপি করুন:
   - `Project URL` → `VITE_SUPABASE_URL`
   - `anon public key` → `VITE_SUPABASE_ANON_KEY`

---

## Step 2: Vercel-এ হোস্টিং ও নিজস্ব ডোমেইন (৫ মিনিট)
> গিটহাব পেজেস শুধুমাত্র স্ট্যাটিক সাইট চালায়; পেমেন্ট (SSLCommerz), কুরিয়ার (Steadfast) ও SMS API নিরাপদে চালাতে **Vercel (ফ্রি প্ল্যান)** ব্যবহার করুন।

1. [https://vercel.com](https://vercel.com)-এ আপনার GitHub দিয়ে লগইন করে `akkas07/Akash-Pro` রিপোজিটরি ইম্পোর্ট করুন।
2. **Environment Variables**-এ `.env.example` অনুযায়ী আপনার কীগুলো যোগ করুন:
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
   - `VITE_META_PIXEL_ID`, `VITE_GA4_MEASUREMENT_ID` (ঐচ্ছিক — অ্যাডমিন সেটিংস থেকেও বসানো যায়)
   - `SSLCZ_STORE_ID`, `SSLCZ_STORE_PASSWD`, `SSLCZ_IS_LIVE=true`
   - `STEADFAST_API_KEY`, `STEADFAST_SECRET_KEY`
   - `BULKSMS_API_KEY`, `BULKSMS_SENDER_ID`
3. Deploy করলেই `/api/sslcommerz-init`, `/api/steadfast-book`, `/api/send-sms` অটোমেটিক লাইভ হয়ে যাবে।
4. **Settings → Domains**-এ আপনার কেনা ডোমেইন (`akashbookshop.com` / `.com.bd`) যুক্ত করুন (ফ্রি SSL অটোমেটিক চালু হবে)।

---

## Step 3: অ্যাডমিন প্যানেল থেকে ৫ সেকেন্ডে সেটআপ
- সাইটের **অ্যাডমিন → সেটিংস (Settings)**-এ গিয়ে:
  - আপনার আসল **WhatsApp বিজনেস নম্বর** বসান (যাতে প্রতিটি পণ্যের "WhatsApp-এ সরাসরি অর্ডার" বাটনে ক্লিক করলেই আপনার হোয়াটসঅ্যাপে অর্ডার মেসেজ আসে)।
  - **Facebook Meta Pixel ID** ও **Google Analytics 4 ID** বসালেই `ViewContent`, `AddToCart`, `Purchase` ইভেন্ট অটো ট্র্যাক হবে।
  - **অর্ডার ট্যাব** থেকে যেকোনো সময় ১ ক্লিকে **Excel / CSV ডাউনলোড** করে Steadfast/Pathao-তে বাল্ক আপলোড করতে পারবেন।

---

## Step 4: পেমেন্ট গেটওয়ে ও কুরিয়ার মার্চেন্ট অ্যাকাউন্ট (বাংলাদেশ)
1. **কুরিয়ার (আগেই চালু করতে পারবেন — COD-এর জন্য):**
   - [Steadfast](https://steadfast.com.bd) / [Pathao Courier](https://merchant.pathao.com)-এ মার্চেন্ট অ্যাকাউন্ট খুলুন (NID + বিকাশ/ব্যাংক দিয়েই ১ দিনে চালু হয়)।
   - Steadfast ড্যাশবোর্ড থেকে `API Key` ও `Secret Key` নিয়ে Vercel Env Vars-এ বসান।
2. **অনলাইন পেমেন্ট (bKash / Nagad / Card):**
   - ই-কমার্স **ট্রেড লাইসেন্স**, **TIN**, ও **বিজনেস ব্যাংক অ্যাকাউন্ট** নিয়ে **SSLCommerz** বা **ShurjoPay**-তে আবেদন করুন।
   - রিভিউয়ের জন্য বাধ্যতামূলক **Privacy Policy, Return & Refund Policy, Delivery Policy, Terms & Conditions** এবং চেকআউট কমপ্লায়েন্স চেকবক্স ইতোমধ্যেই আপনার সাইটে যুক্ত করা আছে।

---

## Step 5: অর্ডার SMS ও মার্কেটিং
- [BulkSMSBD](https://bulksmsbd.net) থেকে SMS প্যাক নিয়ে `BULKSMS_API_KEY` ও `BULKSMS_SENDER_ID` বসালে অর্ডার কনফার্মেশন SMS/OTP চলবে।
- প্রতিটি বই বা পণ্যের মোডালে থাকা **"শেয়ার লিংক কপি করুন"** বাটন দিয়ে সরাসরি পণ্যের লিংক (`?shop=book-shop&product=book-15`) ফেসবুক পেজ ও বুস্টে ব্যবহার করুন।
