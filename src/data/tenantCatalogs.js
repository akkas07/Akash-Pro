/* ==================== MULTI-TENANT NICHE CONFIG & CURATED 50+50 CATALOGS ==================== */

export const NICHE_CONFIG = {
  gadgets: {
    id: 'gadgets',
    name: { bn: 'গ্যাজেট ও স্মার্ট টেক', en: 'Gadgets & Smart Tech' },
    heroImage: './images/hero-smart-2027.jpg',
    heroBadge: {
      bn: '২০২৭ স্মার্ট গ্যাজেট ও লাইফস্টাইল কালেকশন • ৪৮টি পণ্য',
      en: '2027 Smart Gadget & Lifestyle Collection • 48 SKUs',
    },
    heroTitleStart: { bn: 'ভবিষ্যতের স্মার্ট শপিং', en: 'Next-Gen Smart Shopping' },
    heroTitleHighlight: { bn: 'আকাশ গ্যাজেট হাউস', en: 'Akash Gadget House' },
    heroSubtitle: {
      bn: 'AI ওয়্যারেবলস, স্মার্ট হোম, ডেস্ক টেক ও প্রিমিয়াম গ্যাজেট — ১-পেজ চেকআউট, বিকাশ/নগদ ও ২৪ ঘণ্টায় ডেলিভারি।',
      en: 'AI wearables, smart home gear & flagship tech — 1-page checkout, instant rewards & 24h express delivery.',
    },
    catalogTitle: { bn: '২০২৭ ফ্ল্যাগশিপ গ্যাজেট ক্যাটালগ', en: '2027 Flagship Gadget Catalog' },
    catalogSubtitle: {
      bn: '৪৮টি বাছাইকৃত স্মার্ট প্রোডাক্ট — প্রতি পেজে ১২টি করে ৪ পেজে সাজানো',
      en: '48 curated smart products — neatly paginated at 12 cards per page',
    },
    aiPromptHint: {
      bn: '"৫০০০ টাকার নিচে সেরা গ্যাজেট দেখাও"',
      en: '"Show me the best smart picks under ৳5,000"',
    },
    fallbackImages: {
      wearables: './images/earbuds-ai.jpg',
      'smart-home': './images/desk-lamp.jpg',
      'desk-tech': './images/mech-keyboard.jpg',
      'eco-wellness': './images/smart-bottle.jpg',
      'everyday-carry': './images/backpack-solar.jpg',
    },
    categories: [
      { id: 'all', bn: 'সব পণ্য', en: 'All Products' },
      { id: 'wearables', bn: 'ওয়্যারেবল ও অডিও', en: 'Wearables & Audio' },
      { id: 'smart-home', bn: 'স্মার্ট হোম', en: 'Smart Home' },
      { id: 'desk-tech', bn: 'ডেস্ক ও প্রোডাক্টিভিটি', en: 'Desk & Productivity' },
      { id: 'eco-wellness', bn: 'ইকো ও ওয়েলনেস', en: 'Eco & Wellness' },
      { id: 'everyday-carry', bn: 'স্মার্ট ক্যারি ও পাওয়ার', en: 'Everyday Carry & Power' },
    ],
  },

  books: {
    id: 'books',
    name: { bn: 'বুক শপ ও প্রকাশনী', en: 'Online Book Shop' },
    heroImage: './images/shop-art/hero-books.svg',
    heroBadge: {
      bn: 'প্রিমিয়াম প্রো শপ • ৫০টি সেরা ইসলামিক, উপন্যাস ও গল্পের বই',
      en: 'Premium Pro Store • 50 Curated Islamic, Novel & Story Books',
    },
    heroTitleStart: { bn: 'জ্ঞানের ভুবনে স্বাগতম —', en: 'Welcome to the World of Books —' },
    heroTitleHighlight: { bn: 'আকাশ বুক শপ', en: 'Akash Book Shop' },
    heroSubtitle: {
      bn: 'বাছাইকৃত ইসলামিক বই, চিরায়ত বাংলা উপন্যাস, জনপ্রিয় গল্পগুচ্ছ ও আত্ম-উন্নয়নমূলক ৫০টি সেরা বই এখন এক জায়গায় — সারাদেশে ক্যাশ অন ডেলিভারি।',
      en: '50 handpicked Islamic classics, iconic Bengali novels, timeless short stories & self-growth bestsellers with nationwide Cash on Delivery.',
    },
    catalogTitle: { bn: 'সেরা ৫০টি বইয়ের সংগ্রহশালা', en: 'Curated 50-Book Collection' },
    catalogSubtitle: {
      bn: 'ইসলামিক, উপন্যাস, গল্প ও আত্ম-উন্নয়ন — প্রতি পেজে ১২টি করে সুন্দরভাবে সাজানো',
      en: 'Islamic, Novels, Stories & Self-Growth — neatly paginated at 12 books per page',
    },
    aiPromptHint: {
      bn: '"৫০০ টাকার নিচে সেরা ইসলামিক বা উপন্যাস বই দেখাও"',
      en: '"Suggest bestselling Islamic or Bengali novels under ৳500"',
    },
    fallbackImages: {
      islamic: './images/shop-art/book-islamic.svg',
      novel: './images/shop-art/book-novel.svg',
      story: './images/shop-art/book-story.svg',
      'self-help': './images/shop-art/book-selfhelp.svg',
    },
    categories: [
      { id: 'all', bn: 'সব বই (৫০)', en: 'All Books (50)' },
      { id: 'islamic', bn: 'ইসলামিক বই', en: 'Islamic Books' },
      { id: 'novel', bn: 'উপন্যাস', en: 'Novels' },
      { id: 'story', bn: 'গল্প ও সাহিত্য', en: 'Stories & Classics' },
      { id: 'self-help', bn: 'আত্ম-উন্নয়ন ও ব্যবসা', en: 'Self-Help & Business' },
    ],
  },

  fashion: {
    id: 'fashion',
    name: { bn: 'উইমেন্স ফ্যাশন হাউস', en: "Women's Fashion House" },
    heroImage: './images/shop-art/hero-fashion.svg',
    heroBadge: {
      bn: 'প্রিমিয়াম প্রো শপ • মেয়েদের ৫০টি এক্সক্লুসিভ ফ্যাশন কালেকশন',
      en: "Premium Pro Store • 50 Exclusive Women's Fashion Picks",
    },
    heroTitleStart: { bn: 'আভিজাত্য ও আধুনিক স্টাইল —', en: 'Timeless Elegance & Style —' },
    heroTitleHighlight: { bn: 'আকাশ ফ্যাশন হাউস', en: 'Akash Fashion House' },
    heroSubtitle: {
      bn: 'ঢাকাই জামদানি, রাজকীয় কাতান, পাকিস্তানি লন থ্রি-পিস, দুবাই চেরি আবায়া ও ডিজাইনার ব্যাগ-জুয়েলারি — ৫০টি প্রিমিয়াম কালেকশন এখন হাতের মুঠোয়।',
      en: 'Dhakai Jamdani, Royal Katan, Pakistani Lawn 3-Piece, Dubai Cherry Abaya & Designer Bags/Jewelry — 50 curated women’s fashion pieces ready to ship.',
    },
    catalogTitle: { bn: 'মেয়েদের ৫০টি প্রিমিয়াম ফ্যাশন পণ্য', en: "50 Curated Women's Fashion Picks" },
    catalogSubtitle: {
      bn: 'শাড়ি, থ্রি-পিস ও কুর্তি, হিজাব-আবায়া এবং ব্যাগ ও জুয়েলারি — প্রতি পেজে ১২টি করে সাজানো',
      en: 'Sarees, 3-Piece & Kurtis, Hijab & Abaya, Bags & Jewelry — 12 cards per page',
    },
    aiPromptHint: {
      bn: '"২৫০০ টাকার মধ্যে সুন্দর শাড়ি বা থ্রি-পিস দেখাও"',
      en: '"Find elegant sarees or 3-piece outfits under ৳2,500"',
    },
    fallbackImages: {
      saree: './images/shop-art/fashion-saree.svg',
      'salwar-kurti': './images/shop-art/fashion-kurti.svg',
      'hijab-abaya': './images/shop-art/fashion-abaya.svg',
      'bags-jewelry': './images/shop-art/fashion-jewelry.svg',
    },
    categories: [
      { id: 'all', bn: 'সব কালেকশন (৫০)', en: 'All Fashion (50)' },
      { id: 'saree', bn: 'শাড়ি কালেকশন', en: 'Saree Collection' },
      { id: 'salwar-kurti', bn: 'থ্রি-পিস ও কুর্তি', en: '3-Piece & Kurti' },
      { id: 'hijab-abaya', bn: 'হিজাব ও আবায়া', en: 'Hijab & Abaya' },
      { id: 'bags-jewelry', bn: 'ব্যাগ ও জুয়েলারি', en: 'Bags & Jewelry' },
    ],
  },
};

/* ==================== BOOK SHOP FACTORY (EXACTLY 50 BOOKS) ==================== */

const BOOK_RAW = [
  // ---- ISLAMIC BOOKS (14) ----
  ['islamic', 'আর-রাহীকুল মাখতূম (সীরাত গ্রন্থ)', 'Ar-Raheequl Makhtum (Seerah)', 'আল্লামা সফিউর রহমান মোবারকপুরী • হার্ডকভার', 'Allama Safiur Rahman Mubarakpuri • Hardcover', 420, 520, 'বেস্টসেলার', 'Bestseller'],
  ['islamic', 'প্যারাডক্সিক্যাল সাজিদ (সমগ্র)', 'Paradoxical Sajid (Complete)', 'আরিফ আজাদ • সমকালীন ইসলামী সাহিত্য', 'Arif Azad • Contemporary Islamic Literature', 340, 420, 'জনপ্রিয়', 'Top Rated'],
  ['islamic', 'বেলা ফুরাবার আগে', 'Bela Furabar Age', 'আরিফ আজাদ • জীবনঘনিষ্ঠ ইসলামী প্রবন্ধ', 'Arif Azad • Reflective Islamic Essays', 290, 360, 'হট পিক', 'Hot Pick'],
  ['islamic', 'সহীহ বুখারী শরীফ (নির্বাচিত সংকলন)', 'Sahih Al-Bukhari (Selected Volume)', 'ইমাম বুখারী (রহ.) • বঙ্গানুবাদ ও ব্যাখ্যা', 'Imam Bukhari (RA) • Bengali Translation', 680, 820, 'ক্লাসিক', 'Classic'],
  ['islamic', 'রিয়াদুস সালেহীন (হাদীস সংকলন)', 'Riyadus Saliheen (Hadith Anthology)', 'ইমাম নববী (রহ.) • ১ম ও ২য় খণ্ড একত্রে', 'Imam Nawawi (RA) • Combined Edition', 590, 720, 'প্রিমিয়াম', 'Premium'],
  ['islamic', 'প্রোডাক্টিভ মুসলিম (বাংলা অনুবাদ)', 'The Productive Muslim (Bangla)', 'মোহাম্মদ ফারিস • সময় ও আমলের সমন্বয়', 'Mohammed Faris • Faith & Productivity', 360, 450, 'বেস্টসেলার', 'Bestseller'],
  ['islamic', 'সীরাতে ইবনে হিশাম (সংক্ষিপ্ত)', 'Seerat Ibn Hisham (Abridged)', 'ইবনে হিশাম • রাসূল (সা.)-এর পূর্ণাঙ্গ জীবনী', 'Ibn Hisham • Authentic Prophetic Biography', 490, 600, 'প্রিমিয়াম', 'Premium'],
  ['islamic', 'কুরআনের আলোয় জীবন গড়ি', 'Building Life in the Light of Quran', 'তাফসীর ও আমলভিত্তিক প্রেরণাদায়ী গাইড', 'Tafsir & Practical Daily Islamic Guide', 260, 330, 'নতুন', 'New'],
  ['islamic', 'তাফসীরে ইবনে কাসীর (নির্বাচিত সূরা)', 'Tafsir Ibn Kathir (Selected Surahs)', 'ইমাম ইবনে কাসীর • সহজ বাংলা ব্যাখ্যাসহ', 'Imam Ibn Kathir • Clear Bengali Commentary', 740, 890, 'কালেক্টর', 'Collector'],
  ['islamic', 'সহীহ নামাজ ও মাসনূন দোয়া গাইড', 'Sahih Salah & Masnoon Dua Guide', 'চিত্রসহ ওযু, নামাজ ও দৈনন্দিন দোয়ার বই', 'Illustrated Prayer & Daily Sunnah Duas', 210, 270, 'আবশ্যক', 'Essential'],
  ['islamic', 'আসহাবে রাসূলের জীবনকথা (সমগ্র)', 'Lives of the Sahabah (Anthology)', 'ড. মুহাম্মদ আবদুল মাবুদ • প্রেরণাদায়ী জীবনী', 'Dr. M. Abdul Mabud • Inspiring Biographies', 540, 660, 'বেস্টসেলার', 'Bestseller'],
  ['islamic', 'হিসনুল মুসলিম ও হাদীস সম্ভার', 'Hisnul Muslim & Hadith Treasury', 'সকাল-সন্ধ্যার যিকির ও প্রামাণ্য হাদীস', 'Morning-Evening Adhkar & Authentic Hadith', 230, 290, 'পকেট এডিশন', 'Pocket Ed.'],
  ['islamic', 'ফিরে এসো রবের পথে', 'Return to Your Lord', 'হৃদয়ছোঁয়া আত্মশুদ্ধি ও তাওবার বয়ান', 'Heartfelt Reflections on Spiritual Renewal', 280, 350, 'জনপ্রিয়', 'Popular'],
  ['islamic', 'ইসলামী অর্থনীতি ও হালাল ব্যবসা গাইড', 'Islamic Economics & Halal Business', 'ব্যবসায়ীদের জন্য শরিয়াহসম্মত লেনদেন নির্দেশিকা', 'Shariah-Compliant Trade & Finance Guide', 390, 480, '২০২৭ এডিশন', '2027 Ed.'],

  // ---- NOVELS (14) ----
  ['novel', 'হিমু সমগ্র (বিশেষ সংস্করণ)', 'Himu Somogro (Special Edition)', 'হুমায়ূন আহমেদ • চিরসবুজ বাংলা উপন্যাস', 'Humayun Ahmed • Iconic Bengali Novel Series', 690, 850, 'বেস্টসেলার', 'Bestseller'],
  ['novel', 'মিসির আলি সমগ্র', 'Misir Ali Somogro', 'হুমায়ূন আহমেদ • রহস্য ও মনস্তাত্ত্বিক উপন্যাস', 'Humayun Ahmed • Psychological Mystery', 650, 790, 'জনপ্রিয়', 'Top Rated'],
  ['novel', 'শেষের কবিতা', 'Shesher Kobita', 'রবীন্দ্রনাথ ঠাকুর • চিরায়ত রোমান্টিক উপন্যাস', 'Rabindranath Tagore • Classic Romantic Novel', 220, 280, 'চিরায়ত', 'Classic'],
  ['novel', 'পদ্মা নদীর মাঝি', 'Padma Nadir Majhi', 'মানিক বন্দ্যোপাধ্যায় • কালজয়ী বাংলা উপন্যাস', 'Manik Bandopadhyay • Literary Masterpiece', 240, 310, 'ক্লাসিক', 'Classic'],
  ['novel', 'লালসালু', 'Lalsalu', 'সৈয়দ ওয়ালীউল্লাহ • বাংলা সাহিত্যের অনন্য সৃষ্টি', 'Syed Waliullah • Timeless Social Novel', 210, 270, 'ক্লাসিক', 'Classic'],
  ['novel', 'পথের পাঁচালী', 'Pather Panchali', 'বিভূতিভূষণ বন্দ্যোপাধ্যায় • হার্ডকভার সংস্করণ', 'Bibhutibhushan Bandyopadhyay • Hardcover', 320, 400, 'বেস্টসেলার', 'Bestseller'],
  ['novel', 'শঙ্খনীল কারাগার', 'Shonkhonil Karagar', 'হুমায়ূন আহমেদ • মধ্যবিত্ত জীবনের হৃদয়স্পর্শী গল্প', 'Humayun Ahmed • Beloved Family Novel', 260, 330, 'হট পিক', 'Hot Pick'],
  ['novel', 'জোছনা ও জননীর গল্প', 'Jochona O Jononir Golpo', 'হুমায়ূন আহমেদ • মুক্তিযুদ্ধভিত্তিক মহাকাব্যিক উপন্যাস', 'Humayun Ahmed • Epic Liberation War Novel', 560, 690, 'প্রিমিয়াম', 'Premium'],
  ['novel', 'নন্দিত নরকে', 'Nondito Noroke', 'হুমায়ূন আহমেদ • বাংলা উপন্যাসের মাইলফলক', 'Humayun Ahmed • Debut Literary Gem', 230, 290, 'জনপ্রিয়', 'Popular'],
  ['novel', 'দেয়াল (ঐতিহাসিক উপন্যাস)', 'Deyal (Historical Novel)', 'হুমায়ূন আহমেদ • বাংলাদেশের ইতিহাসভিত্তিক উপন্যাস', 'Humayun Ahmed • Historical Fiction', 350, 440, 'বেস্টসেলার', 'Bestseller'],
  ['novel', 'মা (সত্য ঘটনা অবলম্বনে)', 'Maa (Based on True Events)', 'আনিসুল হক • মুক্তিযুদ্ধের অবিস্মরণীয় উপন্যাস', 'Anisul Hoque • Unforgettable War Novel', 310, 390, 'বেস্টসেলার', 'Bestseller'],
  ['novel', 'চিলেকোঠার সেপাই', 'Chilekothar Sepai', 'আখতারুজ্জামান ইলিয়াস • কালজয়ী সাহিত্যকর্ম', 'Akhtaruzzaman Elias • Modern Classic', 440, 540, 'কালেক্টর', 'Collector'],
  ['novel', 'সাতকাহন (অখণ্ড সংস্করণ)', 'Satkahon (Unabridged)', 'সমরেশ মজুমদার • দীপাবলির সংগ্রামী জীবনের উপন্যাস', 'Samaresh Majumdar • Inspiring Saga', 520, 650, 'প্রিমিয়াম', 'Premium'],
  ['novel', 'অরণ্যের দিনরাত্রি', 'Aranyer Dinratri', 'সুনীল গঙ্গোপাধ্যায় • বন্ধুত্ব ও জীবনের উপন্যাস', 'Sunil Gangopadhyay • Classic Fiction', 280, 350, 'জনপ্রিয়', 'Popular'],

  // ---- STORIES & CLASSICS (12) ----
  ['story', 'রবীন্দ্রনাথের গল্পগুচ্ছ (অখণ্ড)', 'Rabindranath Golpoguchchho', 'রবীন্দ্রনাথ ঠাকুর • বাংলা ছোটগল্পের স্বর্ণভাণ্ডার', 'Rabindranath Tagore • Complete Short Stories', 580, 720, 'চিরায়ত', 'Classic'],
  ['story', 'ঠাকুরমার ঝুলি (সচিত্র সংস্করণ)', 'Thakurmar Jhuli (Illustrated)', 'দক্ষিণারঞ্জন মিত্র মজুমদার • রঙিন ছবি ও হার্ডকভার', 'Dakshinaranjan Mitra • Illustrated Hardcover', 340, 430, 'শিশু-কিশোর', 'Kids Classic'],
  ['story', 'তিন গোয়েন্দা ভলিউম ১', 'Tin Goyenda Volume 1', 'রকিব হাসান • কিশোর-রহস্য ও অ্যাডভেঞ্চার সমগ্র', 'Rakib Hasan • Iconic Teen Detective Series', 380, 470, 'বেস্টসেলার', 'Bestseller'],
  ['story', 'ফেলুদা সমগ্র (১ম খণ্ড)', 'Feluda Somogro (Vol. 1)', 'সত্যজিৎ রায় • মগজাস্ত্র ও রোমাঞ্চকর গোয়েন্দা গল্প', 'Satyajit Ray • Legendary Detective Anthology', 620, 760, 'বেস্টসেলার', 'Bestseller'],
  ['story', 'শার্লক হোমস সমগ্র (বাংলা অনুবাদ)', 'Sherlock Holmes Complete (Bangla)', 'আর্থার কোনান ডয়েল • বিশ্বসেরা গোয়েন্দা কাহিনি', 'Arthur Conan Doyle • Classic Mystery', 590, 740, 'প্রিমিয়াম', 'Premium'],
  ['story', 'টেনিদা সমগ্র', 'Tenida Somogro', 'নারায়ণ গঙ্গোপাধ্যায় • হাস্যরস ও অ্যাডভেঞ্চার গল্প', 'Narayan Gangopadhyay • Humorous Stories', 410, 510, 'জনপ্রিয়', 'Popular'],
  ['story', 'ব্যোমকেশ বক্সী সমগ্র', 'Byomkesh Bakshi Somogro', 'শরদিন্দু বন্দ্যোপাধ্যায় • সত্যান্বেষীর রহস্য গল্প', 'Sharadindu Bandyopadhyay • Thriller Classics', 560, 690, 'ক্লাসিক', 'Classic'],
  ['story', 'মুক্তিযুদ্ধের সেরা ২৫ গল্প', '25 Best Liberation War Stories', 'বাংলাদেশের বরেণ্য লেখকদের নির্বাচিত গল্প সংকলন', 'Curated Anthology by Eminent Authors', 330, 420, 'বিশেষ সংকলন', 'Special'],
  ['story', 'কিশোর ক্লাসিক রোমাঞ্চ সমগ্র', 'Youth Adventure Classics', 'বিশ্বসাহিত্যের সেরা রোমাঞ্চকর কিশোর গল্পসমূহ', 'World Adventure Classics in Bangla', 290, 360, 'কিশোর প্রিয়', 'Youth Pick'],
  ['story', 'অদ্ভুতুড়ে ও ভৌতিক গল্প সংকলন', 'Supernatural & Mystery Tales', 'শীর্ষেন্দু ও জনপ্রিয় লেখকদের রোমাঞ্চকর গল্প', 'Thrilling Supernatural Short Stories', 310, 390, 'রহস্য', 'Mystery'],
  ['story', 'চিরায়ত বাংলা ছোটগল্প সম্ভার', 'Timeless Bengali Short Stories', 'শরৎচন্দ্র, তারাশঙ্কর ও বিভূতিভূষণের সেরা গল্প', 'Best Stories of Classic Bengali Masters', 420, 520, 'সংগ্রহযোগ্য', 'Collector'],
  ['story', 'আরব্য রজনীর সেরা গল্প (সচিত্র)', 'Best of Arabian Nights (Bangla)', 'আলাদিন, সিন্দবাদ ও আলীবাবার চিরসবুজ কাহিনি', 'Aladdin, Sinbad & Timeless Folk Tales', 350, 440, 'সচিত্র', 'Illustrated'],

  // ---- SELF-HELP & BUSINESS (10) ----
  ['self-help', 'অ্যাটমিক হ্যাবিটস (বাংলা সংস্করণ)', 'Atomic Habits (Bangla Edition)', 'জেমস ক্লিয়ার • ভালো অভ্যাস গড়ে তোলার বৈজ্ঞানিক সূত্র', 'James Clear • Proven System for Tiny Habits', 340, 440, 'বিশ্বসেরা', 'Global #1'],
  ['self-help', 'রিচ ড্যাড পুওর ড্যাড (বাংলা)', 'Rich Dad Poor Dad (Bangla)', 'রবার্ট কিয়োসাকি • আর্থিক স্বাধীনতা ও বিনিয়োগ শিক্ষা', 'Robert Kiyosaki • Financial Literacy Classic', 310, 390, 'বেস্টসেলার', 'Bestseller'],
  ['self-help', 'দ্য সাইকোলজি অব মানি (বাংলা)', 'The Psychology of Money (Bangla)', 'মরগান হাউসেল • সম্পদ ও অর্থ ব্যবস্থাপনার দর্শন', 'Morgan Housel • Timeless Wealth Lessons', 330, 420, 'টপ রেটেড', 'Top Rated'],
  ['self-help', 'ডিপ ওয়ার্ক (Deep Work বাংলা)', 'Deep Work (Bangla Edition)', 'ক্যাল নিউপোর্ট • গভীর মনোযোগে অসাধারণ সাফল্য', 'Cal Newport • Rules for Focused Success', 320, 400, 'প্রোডাক্টিভিটি', 'Productivity'],
  ['self-help', 'ইকিগাই — দীর্ঘ ও সুখী জীবনের জাপানি রহস্য', 'Ikigai (Bangla Edition)', 'হেক্টর গার্সিয়া • আনন্দময় ও অর্থবহ জীবনের গাইড', 'Hector Garcia • Japanese Secret to Happy Life', 280, 360, 'জনপ্রিয়', 'Popular'],
  ['self-help', 'জিরো টু ওয়ান — স্টার্টআপ গাইড', 'Zero to One (Startup Guide)', 'পিটার থিয়েল • নতুন ব্যবসা ও উদ্ভাবনের রোডম্যাপ', 'Peter Thiel • Notes on Startups & Future', 350, 440, 'উদ্যোক্তা', 'Startup'],
  ['self-help', 'স্মার্ট ই-কমার্স ও অনলাইন ব্যবসা ২০২৭', 'Smart E-Commerce Business 2027', 'বাংলাদেশে আধুনিক অনলাইন ব্যবসা গড়ার পূর্ণাঙ্গ গাইড', 'Complete Playbook for BD Online Founders', 390, 490, '২০২৭ নতুন', '2027 New'],
  ['self-help', 'টাইম ম্যানেজমেন্ট মাস্টারি', 'Time Management Mastery', 'ব্রায়ান ট্রেসি • প্রতিদিন ২ ঘণ্টা বাড়তি সময় বাঁচান', 'Brian Tracy • Double Your Daily Output', 260, 330, 'হট পিক', 'Hot Pick'],
  ['self-help', 'সফল মানুষের ৭টি অভ্যাস (বাংলা)', 'The 7 Habits of Highly Effective People', 'স্টিফেন কোভি • ব্যক্তিত্ব ও নেতৃত্ব বিকাশের বাইবেল', 'Stephen Covey • Personal Leadership Classic', 410, 520, 'ক্লাসিক', 'Classic'],
  ['self-help', 'থিংক অ্যান্ড গ্রো রিচ (বাংলা অনুবাদ)', 'Think and Grow Rich (Bangla)', 'নেপোলিয়ন হিল • লক্ষ্য অর্জন ও সাফল্যের সূত্র', 'Napoleon Hill • Classic Mindset Blueprint', 290, 370, 'বেস্টসেলার', 'Bestseller'],
];

export const bookShopProducts = BOOK_RAW.map((item, idx) => {
  const [category, nameBn, nameEn, tagBn, tagEn, price, originalPrice, badgeBn, badgeEn] = item;
  const imgMap = NICHE_CONFIG.books.fallbackImages;
  const rating = Number((4.7 + ((idx * 7) % 4) * 0.08).toFixed(1));
  const reviewCount = 45 + ((idx * 29) % 210);
  const stock = 12 + ((idx * 5) % 35);
  return {
    id: `book-${String(idx + 1).padStart(2, '0')}`,
    category,
    price,
    originalPrice,
    rating: Math.min(5.0, rating),
    reviewCount,
    stock,
    image: imgMap[category],
    badge: { bn: badgeBn, en: badgeEn },
    tags: ['book', category, 'akash-book-shop', '2027'],
    colors: [
      { id: 'hardcover', name: { bn: 'হার্ডকভার এডিশন', en: 'Hardcover Edition' }, hex: '#065F46' },
      { id: 'paperback', name: { bn: 'পেপারব্যাক এডিশন', en: 'Paperback Edition' }, hex: '#D97706' },
    ],
    name: { bn: nameBn, en: nameEn },
    tagline: { bn: tagBn, en: tagEn },
    description: {
      bn: `${nameBn} — ${tagBn}। উন্নতমানের অফসেট কাগজ, ঝকঝকে ছাপা ও টেকসই বাঁধাইসহ আকাশ বুক শপের অথেনটিক অরিজিনাল কপি। সারাদেশে দ্রুত ক্যাশ অন ডেলিভারি ও গিফট র‍্যাপিং সুবিধা।`,
      en: `${nameEn} — ${tagEn}. Printed on premium acid-free cream paper with durable binding. 100% authentic edition from Akash Book Shop with fast nationwide Cash on Delivery.`,
    },
    highlights: {
      bn: [
        '১০০% অরিজিনাল ও ঝকঝকে অফসেট প্রিন্ট',
        'উন্নত বাঁধাই ও ফ্রি প্রিমিয়াম বুকমার্ক',
        'ঢাকায় ২৪ ঘণ্টা ও সারাদেশে ৪৮ ঘণ্টায় ক্যাশ অন ডেলিভারি',
      ],
      en: [
        '100% Authentic Publisher Edition & Crisp Offset Print',
        'Durable Binding + Complimentary Bookmark Included',
        '24h Dhaka & 48h Nationwide Cash on Delivery',
      ],
    },
    specs: [
      { label: { bn: 'বাঁধাই', en: 'Binding' }, value: idx % 2 === 0 ? 'Hardcover' : 'Premium Paperback' },
      { label: { bn: 'কাগজ', en: 'Paper' }, value: '80gsm Cream Offset' },
      { label: { bn: 'ভাষা', en: 'Language' }, value: 'Bangla / Bilingual' },
      { label: { bn: 'ডেলিভারি', en: 'Delivery' }, value: '24-48h Nationwide' },
    ],
    reviews: [
      {
        user: idx % 2 === 0 ? 'তানভীর হাসান' : 'মালিহা রহমান',
        date: '2026-12-20',
        comment: {
          bn: 'কাগজের মান ও বাঁধাই অসাধারণ ছিল! অর্ডার করার পরদিনই হাতে পেয়েছি।',
          en: 'Crisp print quality and sturdy binding! Arrived the very next day.',
        },
      },
    ],
  };
});

/* ==================== WOMEN'S FASHION HOUSE FACTORY (EXACTLY 50 PRODUCTS) ==================== */

const FASHION_RAW = [
  // ---- SAREE COLLECTION (14) ----
  ['saree', 'রয়্যাল ঢাকাই জামদানি শাড়ি (হাফ সিল্ক)', 'Royal Dhakai Jamdani Saree', 'হাতে বোনা ঐতিহ্যবাহী নকশা ও সোনালি জরি পাড়', 'Handwoven Heritage Motif with Golden Zari Border', 4850, 5800, 'সিগনেচার', 'Signature'],
  ['saree', 'মিরপুর কাতান বেনারসি শাড়ি (ব্রাইডাল)', 'Mirpur Katan Banarasi Saree', 'উৎসব ও বিয়ের জন্য রাজকীয় জরি বুননের কাতান', 'Regal Festive & Bridal Gold Zari Weave', 6500, 7900, 'ব্রাইডাল', 'Bridal'],
  ['saree', 'পিওর সিল্ক মসলিন জামদানি শাড়ি', 'Pure Silk Muslin Jamdani', 'হালকা, কোমল ও অভিজাত পার্টি লুকের মসলিন', 'Featherlight Luxury Party Muslin Saree', 5400, 6500, 'প্রিমিয়াম', 'Premium'],
  ['saree', 'টাঙ্গাইল তাঁত কটন শাড়ি (ডেইলি এলিগ্যান্ট)', 'Tangail Tant Cotton Saree', 'গরমে আরামদায়ক ১০০% পিওর কটন হ্যান্ডলুম', 'Breathable 100% Pure Cotton Handloom', 1450, 1850, 'বেস্টসেলার', 'Bestseller'],
  ['saree', 'ফ্লোরাল প্যাস্টেল অর্গানজা শাড়ি', 'Floral Pastel Organza Saree', 'সফট পিঙ্ক ফ্লোরাল প্রিন্ট ও ম্যাচিং ব্লাউজ পিস', 'Soft Pink Floral Organza with Blouse Piece', 2650, 3200, 'ট্রেন্ডিং', 'Trending'],
  ['saree', 'কাঞ্জিভরম গোল্ডেন বর্ডার সিল্ক শাড়ি', 'Kanjivaram Golden Border Silk', 'উজ্জ্বল মেরুন ও গোল্ডেন টেম্পল পাড়ের শাড়ি', 'Rich Maroon Silk with Golden Temple Border', 5900, 7200, 'রয়্যাল', 'Royal'],
  ['saree', 'হ্যান্ড-পেইন্টেড হাফ-সিল্ক শাড়ি', 'Hand-Painted Half-Silk Saree', 'আর্টিস্টিক পদ্ম ফুলের হাতে আঁকা ডিজাইনার শাড়ি', 'Artisan Lotus Hand-Painted Designer Saree', 2350, 2900, 'আর্টিসান', 'Artisan'],
  ['saree', 'মণিপুরী ঐতিহ্যবাহী হ্যান্ডলুম শাড়ি', 'Manipuri Heritage Handloom Saree', 'সিলেটের ঐতিহ্যবাহী মোইরাং ফী পাড়ের শাড়ি', 'Authentic Sylhet Moirangphee Temple Border', 1850, 2300, 'ঐতিহ্য', 'Heritage'],
  ['saree', 'টিস্যু জরি পার্টি শিমার শাড়ি', 'Tissue Zari Party Shimmer Saree', 'সন্ধ্যার পার্টির জন্য গ্ল্যামারাস রোজ-গোল্ড শিমার', 'Glamorous Rose-Gold Shimmer Evening Saree', 3600, 4400, 'পার্টি স্পেশাল', 'Party'],
  ['saree', 'ব্লক-প্রিন্ট সফট লিনেন কটন শাড়ি', 'Block-Print Soft Linen Saree', 'অফিস ও ক্যাজুয়াল ওয়্যারের জন্য স্মার্ট লিনেন', 'Smart Casual & Office Wear Breathable Linen', 1650, 2100, 'অফিস লুক', 'Office Chic'],
  ['saree', 'এমব্রয়ডারি সিকুইন জর্জেট শাড়ি', 'Embroidered Sequin Georgette Saree', 'ফ্লোয়ি জর্জেটের ওপর সূক্ষ্ম সিকুইন ওয়ার্ক', 'Flowy Georgette with Delicate Sequin Work', 3250, 3950, 'হট পিক', 'Hot Pick'],
  ['saree', 'পিওর তসর সিল্ক হ্যান্ডলুম শাড়ি', 'Pure Tussar Silk Handloom Saree', 'প্রাকৃতিক সোনালি আভা ও কনট্রাস্ট আঁচল', 'Natural Golden Sheen with Contrast Pallu', 4200, 5100, 'লাক্সারি', 'Luxury'],
  ['saree', 'বাটিক ডাই সফট মলমল কটন শাড়ি', 'Batik Dyed Soft Mulmul Saree', 'নরম মলমল কাপড়ে আকর্ষণীয় ডুয়েল-টোন বাটিক', 'Ultra-Soft Mulmul Cotton Dual-Tone Batik', 1350, 1700, 'বাজেট ফ্রেন্ডলি', 'Value Pick'],
  ['saree', 'মিরর-ওয়ার্ক ফেস্টিভ শিফন শাড়ি', 'Mirror-Work Festive Chiffon Saree', 'ঈদ ও উৎসবের জন্য ঝলমলে মিরর বর্ডার শিফন', 'Sparkling Mirror-Border Festive Chiffon', 2950, 3600, 'ফেস্টিভ', 'Festive'],

  // ---- SALWAR & KURTI (14) ----
  ['salwar-kurti', 'পাকিস্তানি প্রিমিয়াম লন থ্রি-পিস (অরিজিনাল)', 'Original Pakistani Lawn 3-Piece', 'সফট সুইস লন কামিজ, শিফন ওড়না ও ম্যাচিং সালোয়ার', 'Swiss Lawn Kameez, Chiffon Dupatta & Trouser', 2850, 3500, 'বেস্টসেলার', 'Bestseller'],
  ['salwar-kurti', 'লাক্সারি জর্জেট এমব্রয়ডারি পার্টি থ্রি-পিস', 'Luxury Embroidered Party 3-Piece', 'কারচুপি ও স্টোন-ওয়ার্ক করা রাজকীয় পার্টি ড্রেস', 'Intricate Karchupi & Stone-Work Party Set', 4450, 5400, 'পার্টি হিট', 'Party Hit'],
  ['salwar-kurti', 'লখনৌ চিকনকারি প্যাস্টেল কুর্তি', 'Lucknowi Chikankari Pastel Kurti', 'হাতে করা সূক্ষ্ম চিকনকারি কাজ ও আরামদায়ক কটন', 'Delicate Hand-Done Chikankari Soft Cotton', 1550, 1950, 'ট্রেন্ডিং', 'Trending'],
  ['salwar-kurti', 'ফ্লোর-টাচ রয়েল আনারকলি গাউন', 'Floor-Touch Royal Anarkali Gown', 'ঘেরওয়ালা ফ্লোয়ি জর্জেট গাউন ও জরি ওড়না', 'Flared Flowy Georgette Gown with Zari Dupatta', 3850, 4700, 'রয়্যাল', 'Royal'],
  ['salwar-kurti', 'জয়পুরী কটন ব্লক-প্রিন্ট থ্রি-পিস', 'Jaipuri Cotton Block-Print 3-Piece', 'প্রতিদিনের ব্যবহারের জন্য রঙপাকা পিওর কটন', 'Colorfast Pure Cotton Everyday 3-Piece', 1690, 2150, 'জনপ্রিয়', 'Popular'],
  ['salwar-kurti', 'মসলিন অর্গানজা ওড়না ফেস্টিভ সেট', 'Muslin & Organza Dupatta Set', 'মসলিন কামিজের সাথে ডিজিটাল প্রিন্ট অর্গানজা ওড়না', 'Muslin Kameez with Digital Organza Dupatta', 3450, 4200, 'প্রিমিয়াম', 'Premium'],
  ['salwar-kurti', 'স্মার্ট ইন্দো-ওয়েস্টার্ন লং কুর্তি', 'Smart Indo-Western Long Kurti', 'ভার্সিটি ও অফিসের জন্য স্টাইলিশ এ-লাইন কুর্তি', 'Stylish A-Line Kurti for Campus & Office', 1290, 1650, 'ক্যাম্পাস হিট', 'Campus Hit'],
  ['salwar-kurti', 'ঈদ স্পেশাল সারারা ও শর্ট কামিজ সেট', 'Eid Special Sharara & Kurti Set', 'জমকালো ঘেরওয়ালা সারারা ও এমব্রয়ডারি টপ', 'Festive Flared Sharara with Embroidered Top', 4200, 5100, 'ফেস্টিভ', 'Festive'],
  ['salwar-kurti', 'প্যাস্টেল মিন্ট কো-অর্ড সেট (২-পিস)', 'Pastel Mint Co-Ord Set (2-Piece)', 'মডার্ন লিনেন টপ ও ওয়াইড-লেগ প্যান্ট সেট', 'Modern Linen Top & Wide-Leg Pants Combo', 1950, 2450, '২০২৭ ট্রেন্ড', '2027 Trend'],
  ['salwar-kurti', 'হ্যান্ড-ওয়ার্ক কটন ফ্লোরাল কুর্তি', 'Hand-Work Cotton Floral Kurti', 'গলায় সূক্ষ্ম হাতের কাজ ও ব্রেথেবল ফ্যাব্রিক', 'Artisanal Neckline Embroidery Breathable Cotton', 1180, 1500, 'ডেইলি ওয়্যার', 'Daily Wear'],
  ['salwar-kurti', 'ভেলভেট উইন্টার পার্টি থ্রি-পিস', 'Velvet Evening Party 3-Piece', 'মাইক্রো ভেলভেট ও সোনালি সুতার রাজকীয় কাজ', 'Plush Micro-Velvet with Gold Threadwork', 4950, 5950, 'লাক্সারি', 'Luxury'],
  ['salwar-kurti', 'ফ্লোরাল জর্জেট সামার ম্যাক্সি ড্রেস', 'Floral Georgette Summer Maxi', 'বেল্টযুক্ত এলিগ্যান্ট ফুল-স্লিভ লং ম্যাক্সি', 'Belted Full-Sleeve Flowy Maxi Dress', 2150, 2650, 'হট পিক', 'Hot Pick'],
  ['salwar-kurti', 'পিওর কটন চুনরি প্রিন্ট থ্রি-পিস', 'Pure Cotton Chunri Print 3-Piece', 'উৎসবমুখর চুনরি প্রিন্ট ও ম্যাচিং কটন ওড়না', 'Vibrant Chunri Print with Soft Cotton Dupatta', 1750, 2200, 'বেস্টসেলার', 'Bestseller'],
  ['salwar-kurti', 'ডিজাইনার কাফতান স্টাইল কুর্তি', 'Designer Kaftan Style Kurti', 'রিল্যাক্সড ফিট ও ট্যাসেল বর্ডার স্টাইলিশ কাফতান', 'Relaxed-Fit Tassel-Trim Stylish Kaftan', 1450, 1850, 'নতুন', 'New'],

  // ---- HIJAB & ABAYA (11) ----
  ['hijab-abaya', 'দুবাই চেরি অরিজিনাল প্রিমিয়াম আবায়া', 'Original Dubai Cherry Abaya', 'অরিজিনাল দুবাই চেরি কাপড়ে পার্ল ও স্টোন কাজ', 'Authentic Dubai Cherry Fabric with Pearl Trim', 2650, 3300, 'বেস্টসেলার', 'Bestseller'],
  ['hijab-abaya', 'জর্জেট স্টোন-ওয়ার্ক পার্টি বোরকা সেট', 'Georgette Stone-Work Party Borka', 'ম্যাচিং হিজাব ও কোটিসহ ২-পার্ট পার্টি বোরকা', '2-Part Party Borka with Matching Hijab', 3450, 4200, 'পার্টি স্পেশাল', 'Party'],
  ['hijab-abaya', 'বাটারফ্লাই কাফতান মডেস্ট আবায়া', 'Butterfly Kaftan Modest Abaya', 'প্রশস্ত ঘের ও ফ্লোয়ি সিলুয়েটের আরামদায়ক আবায়া', 'Flowy Wide-Drape Modest Kaftan Abaya', 2350, 2900, 'জনপ্রিয়', 'Popular'],
  ['hijab-abaya', 'প্রিমিয়াম মালয়েশিয়ান শিফন হিজাব (৩-পিস)', 'Malaysian Chiffon Hijab Pack (3)', 'সফট নন-স্লিপ শিফন হিজাবের ৩টি প্যাস্টেল শেড', '3 Soft Non-Slip Pastel Chiffon Hijabs', 990, 1300, 'কম্বো অফার', 'Combo'],
  ['hijab-abaya', 'পিন-ফ্রি রেডি ইনস্ট্যান্ট হিজাব', 'Pin-Free Ready Instant Hijab', '১ মিনিটে পরা যায় — অফিস ও ভ্রমণের সেরা সঙ্গী', 'Wear in 10 Seconds — Travel & Office Friendly', 550, 720, 'স্মার্ট পিক', 'Smart Pick'],
  ['hijab-abaya', 'মদিনা সিল্ক প্রিমিয়াম লং হিজাব', 'Medina Silk Premium Long Hijab', 'কুঁচকায় না ও সারাদিন আরামদায়ক মদিনা সিল্ক', 'Wrinkle-Free Breathable Medina Silk Hijab', 620, 800, 'টপ রেটেড', 'Top Rated'],
  ['hijab-abaya', 'ফ্রন্ট-ওপেন কিমোনো শেরওয়ানি আবায়া', 'Front-Open Kimono Abaya', 'ইনার গাউন, বেল্ট ও ওপেন কোটিসহ ৩-পিস সেট', '3-Piece Set with Inner Dress, Belt & Kimono', 3150, 3850, 'প্রিমিয়াম', 'Premium'],
  ['hijab-abaya', 'এমব্রয়ডারি সফট নোজ-পিস নিকাব সেট', 'Embroidered Soft Niqab & Hijab', 'ব্রেথেবল জর্জেট ফ্যাব্রিকে আরামদায়ক ৩-লেয়ার নিকাব', 'Breathable 3-Layer Georgette Niqab Set', 780, 980, 'আরামদায়ক', 'Comfort'],
  ['hijab-abaya', 'কটন টিউব আন্ডার-ক্যাপ ও ম্যাগনেট পিন বক্স', 'Cotton Undercap & Magnet Pin Box', '৪টি সফট ক্যাপ + ৬টি নো-স্ন্যাগ ম্যাগনেটিক পিন', '4 Soft Undercaps + 6 Snag-Free Magnet Pins', 490, 650, 'আবশ্যক', 'Essential'],
  ['hijab-abaya', 'ডাবল-লেয়ার ইসলামিক লং খিমার সেট', 'Double-Layer Long Khimar Set', 'সম্পূর্ণ পর্দা ও নামাজের উপযোগী ফ্লোয়ি খিমার', 'Full-Coverage Flowy Prayer & Modest Khimar', 1950, 2450, 'মডেস্ট', 'Modest'],
  ['hijab-abaya', 'ডাস্টি রোজ পার্ল-ওয়ার্ক ফ্রক আবায়া', 'Dusty Rose Pearl-Work Frock Abaya', 'কুঁচিযুক্ত ফ্লেয়ারড ডাস্টি রোজ পার্টি আবায়া', 'Pleated Flared Dusty Rose Pearl Abaya', 2890, 3550, 'ট্রেন্ডিং', 'Trending'],

  // ---- BAGS & JEWELRY (11) ----
  ['bags-jewelry', 'প্রিমিয়াম ভগান লেদার টোট হ্যান্ডব্যাগ', 'Premium Vegan Leather Tote Bag', 'ল্যাপটপ ও প্রতিদিনের জিনিস রাখার স্মার্ট লেডিস ব্যাগ', 'Spacious Structured Everyday & Office Tote', 2250, 2850, 'বেস্টসেলার', 'Bestseller'],
  ['bags-jewelry', 'গোল্ডেন পার্ল পার্টি ক্লাচ ব্যাগ', 'Golden Pearl Party Clutch Bag', 'বিয়ে ও পার্টির জন্য চেইন-স্ট্র্যাপ ডিজাইনার ক্লাচ', 'Bridal & Evening Chain-Strap Pearl Clutch', 1650, 2100, 'পার্টি লুক', 'Party Chic'],
  ['bags-jewelry', 'মুক্তার নেকলেস ও ঝুমকা কানের দুল সেট', 'Pearl Necklace & Jhumka Set', 'আসল ফ্রেশওয়াটার পার্ল লুকের অভিজাত গহনা সেট', 'Elegant Freshwater-Style Pearl Jewelry Set', 1450, 1850, 'এলিগ্যান্ট', 'Elegant'],
  ['bags-jewelry', 'অক্সিডাইজড সিলভার বোহো গহনা সেট', 'Oxidized Silver Boho Jewelry Set', 'শাড়ি ও কুর্তির সাথে দারুণ মানানসই ট্রাইবাল চোকার', 'Artisan Tribal Choker & Matching Earrings', 890, 1150, 'ট্রেন্ডিং', 'Trending'],
  ['bags-jewelry', 'গোল্ড-প্লেটেড কুন্দন চুড়ি সেট (৬ পিস)', 'Gold-Plated Kundan Bangle Set (6)', 'স্টোন বসানো রঙ-টেকসই গোল্ড প্লেটেড চুড়ি', 'Tarnish-Resistant Stone-Studded Bangles', 1250, 1600, 'ফেস্টিভ', 'Festive'],
  ['bags-jewelry', 'রয়্যাল ব্রাইডাল কুন্দন চোকার সেট', 'Royal Bridal Kundan Choker Set', 'চোকার, কানের দুল ও টিকলিসহ সম্পূর্ণ ব্রাইডাল সেট', 'Complete Choker, Earrings & Maang Tikka Set', 3650, 4500, 'ব্রাইডাল', 'Bridal'],
  ['bags-jewelry', 'মিনি ক্রসবডি রোজ-গোল্ড শোল্ডার ব্যাগ', 'Mini Crossbody Shoulder Bag', 'হালকা ও স্টাইলিশ চেইন-স্ট্র্যাপ ডেইলি স্লিং ব্যাগ', 'Compact Quilted Chain-Strap Sling Bag', 1490, 1900, 'হট পিক', 'Hot Pick'],
  ['bags-jewelry', 'ক্যাট-আই UV400 ডিজাইনার সানগ্লাস', 'Cat-Eye UV400 Designer Sunglasses', 'পোলারাইজড রোজ-টিন্ট লেন্স ও প্রিমিয়াম কেস', 'Polarized Rose-Tint Lenses with Hard Case', 950, 1250, 'সামার হিট', 'Summer Hit'],
  ['bags-jewelry', 'রোজ ভ্যানিলা লাক্সারি বডি মিস্ট ও পারফিউম', 'Rose Vanilla Luxury Eau de Parfum', 'দীর্ঘস্থায়ী ১২ ঘণ্টার মিষ্টি ফ্লোরাল সুবাস (100ml)', '12-Hour Long-Lasting Floral Fragrance (100ml)', 1590, 1990, 'সিগনেচার', 'Signature'],
  ['bags-jewelry', 'ক্রিস্টাল ডায়াল রোজ-গোল্ড লেডিস ঘড়ি', 'Crystal Dial Rose-Gold Ladies Watch', 'মেশ-স্ট্র্যাপ ওয়াটার-রেজিস্ট্যান্ট ডিজাইনার ঘড়ি', 'Mesh-Strap Water-Resistant Dress Watch', 2450, 3100, 'গিফট চয়েস', 'Gift Pick'],
  ['bags-jewelry', 'প্রিমিয়াম ভেলভেট জুয়েলারি ও হেয়ার-ক্লিপ বক্স', 'Velvet Jewelry & Hair-Clip Organizer', 'ভ্রমণ উপযোগী ট্রাভেল অর্গানাইজার + ৬টি পার্ল ক্লিপ', 'Travel Organizer Box + 6 Pearl Hair Clips', 1150, 1450, 'কম্বো গিফট', 'Gift Box'],
];

export const fashionHouseProducts = FASHION_RAW.map((item, idx) => {
  const [category, nameBn, nameEn, tagBn, tagEn, price, originalPrice, badgeBn, badgeEn] = item;
  const imgMap = NICHE_CONFIG.fashion.fallbackImages;
  const rating = Number((4.7 + ((idx * 5) % 4) * 0.08).toFixed(1));
  const reviewCount = 38 + ((idx * 31) % 190);
  const stock = 8 + ((idx * 7) % 28);
  return {
    id: `fash-${String(idx + 1).padStart(2, '0')}`,
    category,
    price,
    originalPrice,
    rating: Math.min(5.0, rating),
    reviewCount,
    stock,
    image: imgMap[category],
    badge: { bn: badgeBn, en: badgeEn },
    tags: ['fashion', 'women', category, 'akash-fashion-house', '2027'],
    colors: [
      { id: 'rose', name: { bn: 'ডাস্টি রোজ', en: 'Dusty Rose' }, hex: '#E11D48' },
      { id: 'maroon', name: { bn: 'রয়্যাল মেরুন', en: 'Royal Maroon' }, hex: '#881337' },
      { id: 'champagne', name: { bn: 'শ্যাম্পেইন গোল্ড', en: 'Champagne Gold' }, hex: '#D97706' },
    ],
    name: { bn: nameBn, en: nameEn },
    tagline: { bn: tagBn, en: tagEn },
    description: {
      bn: `${nameBn} — ${tagBn}। আকাশ ফ্যাশন হাউসের এক্সক্লুসিভ ২০২৭ কালেকশন। নিখুঁত ফিনিশিং, আরামদায়ক প্রিমিয়াম ফ্যাব্রিক ও ৭ দিনের সহজ এক্সচেঞ্জ গ্যারান্টিসহ সারাদেশে হোম ডেলিভারি।`,
      en: `${nameEn} — ${tagEn}. Exclusive 2027 arrival at Akash Fashion House featuring fine craftsmanship, skin-friendly premium fabrics, and 7-day easy size/color exchange.`,
    },
    highlights: {
      bn: [
        '১০০% কোয়ালিটি চেকড প্রিমিয়াম ফ্যাব্রিক ও ফিনিশিং',
        'ছবির সাথে হুবহু মিল ও ৭ দিনের সহজ এক্সচেঞ্জ গ্যারান্টি',
        'ডেলিভারি ম্যানের সামনে চেক করে ক্যাশ অন ডেলিভারি সুবিধা',
      ],
      en: [
        '100% Quality-Checked Premium Fabric & Finishing',
        'True-to-Photo Guarantee + 7-Day Easy Exchange',
        'Open-Box Verification & Cash on Delivery Nationwide',
      ],
    },
    specs: [
      { label: { bn: 'সাইজ', en: 'Sizes' }, value: category === 'saree' ? '12 Haat + Blouse' : 'S / M / L / XL / Free' },
      { label: { bn: 'কালেকশন', en: 'Collection' }, value: 'Akash Fashion 2027' },
      { label: { bn: 'এক্সচেঞ্জ', en: 'Exchange' }, value: '7 Days Easy Return' },
      { label: { bn: 'ডেলিভারি', en: 'Shipping' }, value: '24-48h Home Delivery' },
    ],
    reviews: [
      {
        user: idx % 2 === 0 ? 'নুসরাত জাহান' : 'ফারজানা আক্তার',
        date: '2026-12-21',
        comment: {
          bn: 'কাপড়ের মান ও কালার ছবির চেয়েও সুন্দর হয়েছে! প্যাকেজিংও খুব প্রিমিয়াম ছিল।',
          en: 'The fabric quality and shade look even better in person! Super neat packaging.',
        },
      },
    ],
  };
});

export function getStarterCatalogByNiche(niche, defaultGadgets) {
  if (niche === 'books') return bookShopProducts;
  if (niche === 'fashion') return fashionHouseProducts;
  return defaultGadgets;
}
