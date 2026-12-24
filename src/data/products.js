export const initialProducts = [
  {
    id: 'aurapods-ai-pro',
    category: 'wearables',
    price: 6490,
    originalPrice: 7990,
    rating: 4.9,
    reviewCount: 214,
    stock: 18,
    image: './images/earbuds-ai.jpg',
    badge: { bn: 'AI ফ্ল্যাগশিপ', en: 'AI Flagship' },
    tags: ['ai', 'bestseller', 'audio'],
    colors: [
      { id: 'obsidian', name: { bn: 'অবসিডিয়ান ব্ল্যাক', en: 'Obsidian Black' }, hex: '#1e293b' },
      { id: 'titanium', name: { bn: 'টাইটানিয়াম সিলভার', en: 'Titanium Silver' }, hex: '#94a3b8' },
      { id: 'emerald', name: { bn: 'এমেরাল্ড টিল', en: 'Emerald Teal' }, hex: '#0d9488' },
    ],
    name: {
      bn: 'AuraPods AI Pro (লাইভ অনুবাদ ইয়ারবাডস)',
      en: 'AuraPods AI Pro (Live Translate Earbuds)',
    },
    tagline: {
      bn: '৪২ ভাষায় রিয়েল-টাইম AI অনুবাদ ও ৪৮dB নয়েজ ক্যান্সেলেশন',
      en: 'Real-time 42-language AI translation & 48dB Hybrid ANC',
    },
    description: {
      bn: '২০২৭ সালের সবচেয়ে স্মার্ট অডিও সঙ্গী। মিটিং, ট্রাভেল বা কল—বাংলা ও ইংরেজিসহ ৪২টি ভাষায় সরাসরি অনুবাদ শুনুন। একবার চার্জে ৩৬ ঘণ্টা ব্যাকআপ এবং IPX5 ওয়াটার রেজিস্ট্যান্স।',
      en: 'Your smartest 2027 audio companion. Enjoy real-time Bangla ↔ English and 42-language live translation during meetings or travel, paired with studio-grade 48dB adaptive ANC and 36-hour total battery.',
    },
    highlights: {
      bn: [
        'রিয়েল-টাইম বাংলা ↔ ইংরেজি AI ভয়েস ট্রান্সলেশন',
        '৪৮dB অ্যাডাপ্টিভ হাইব্রিড অ্যাক্টিভ নয়েজ ক্যান্সেলেশন',
        'মোট ৩৬ ঘণ্টা ব্যাটারি + ১০ মিনিটে ৫ ঘণ্টা ফাস্ট চার্জ',
        'ব্লুটুথ ৫.৪ ডুয়াল ডিভাইস স্মার্ট সুইচিং',
      ],
      en: [
        'Real-time Bangla ↔ English AI voice translation',
        '48dB Adaptive Hybrid Active Noise Cancellation',
        '36h total playtime + 10-min flash charge for 5h audio',
        'Bluetooth 5.4 Dual-Device Seamless Multipoint',
      ],
    },
    specs: [
      { label: { bn: 'ড্রাইভার', en: 'Driver' }, value: '11mm Titanium Dynamic' },
      { label: { bn: 'ব্যাটারি', en: 'Battery' }, value: '9h Buds / 36h Case' },
      { label: { bn: 'ওয়াটারপ্রুফ', en: 'Protection' }, value: 'IPX5 Sweat & Rain' },
      { label: { bn: 'চার্জিং', en: 'Charging' }, value: 'USB-C & Qi2 Wireless' },
    ],
    reviews: [
      {
        user: 'তানভীর আহমেদ',
        rating: 5,
        date: 'Dec 2026',
        comment: {
          bn: 'সাউন্ড কোয়ালিটি অসাধারণ! ক্লায়েন্ট মিটিংয়ে লাইভ ট্রান্সলেশন ফিচারটা দারুণ কাজে লাগে।',
          en: 'Incredible ANC and clarity. The live translation feature is a game changer for client calls.',
        },
      },
      {
        user: 'Nadia Rahman',
        rating: 5,
        date: 'Nov 2026',
        comment: {
          bn: 'কানে খুব আরামদায়ক, আর ডেলিভারি ২৪ ঘণ্টার আগেই পেয়েছি।',
          en: 'Super comfortable fit and arrived in Dhaka within 18 hours!',
        },
      },
    ],
  },
  {
    id: 'pulsering-watch-s7',
    category: 'wearables',
    price: 8950,
    originalPrice: 10500,
    rating: 4.8,
    reviewCount: 162,
    stock: 9,
    image: './images/smartwatch-aura.jpg',
    badge: { bn: 'নতুন ২০২৭', en: 'New 2027' },
    tags: ['ai', 'health', 'bestseller'],
    colors: [
      { id: 'sage', name: { bn: 'সেজ এমেরাল্ড', en: 'Sage Emerald' }, hex: '#0f766e' },
      { id: 'graphite', name: { bn: 'গ্রাফাইট', en: 'Graphite' }, hex: '#334155' },
    ],
    name: {
      bn: 'PulseRing Watch S7 টাইটানিয়াম স্মার্টওয়াচ',
      en: 'PulseRing Watch S7 Titanium Smartwatch',
    },
    tagline: {
      bn: '১৪ দিন ব্যাটারি, স্মার্ট স্ট্রেস ও স্লিপ কোচ, বাংলা নোটিফিকেশন',
      en: '14-day battery, AI stress & recovery coach, crisp LTPO AMOLED',
    },
    description: {
      bn: 'এয়ারোস্পেস টাইটানিয়াম বডি ও আল্ট্রা-ব্রাইট ২,০০০ নিটস অ্যামোলেড ডিসপ্লে। হার্ট রেট, SpO2, স্ট্রেস ও ঘুমের গভীর বিশ্লেষণসহ সম্পূর্ণ বাংলা নোটিফিকেশন সাপোর্ট।',
      en: 'Crafted from aerospace-grade titanium with a 2,000-nit LTPO AMOLED display. Monitors HRV, SpO2, stress recovery, and sleep stages with full Bangla notification rendering.',
    },
    highlights: {
      bn: [
        'এক চার্জে টানা ১৪ দিন পর্যন্ত ব্যাটারি লাইফ',
        '২,০০০ নিটস সাফায়ার গ্লাস AMOLED ডিসপ্লে',
        '৫ATM সুইমিং-প্রুফ ও ডুয়াল-ব্যান্ড GPS',
        'ব্লুটুথ কলিং ও বাংলা স্মার্ট নোটিফিকেশন',
      ],
      en: [
        'Up to 14 days battery life on a single charge',
        '2,000-nit Sapphire Crystal AMOLED Display',
        '5ATM Swim-Proof + Dual-Band Precision GPS',
        'Bluetooth Calling & Full Bangla Font Support',
      ],
    },
    specs: [
      { label: { bn: 'কেস ম্যাটেরিয়াল', en: 'Case' }, value: 'Grade-5 Titanium' },
      { label: { bn: 'ডিসপ্লে', en: 'Display' }, value: '1.43" LTPO AMOLED' },
      { label: { bn: 'ওয়াটার রেটিং', en: 'Water Rating' }, value: '5ATM (50m)' },
      { label: { bn: 'ব্যাটারি', en: 'Battery' }, value: '14 Days Typical' },
    ],
    reviews: [
      {
        user: 'রাফিউল ইসলাম',
        rating: 5,
        date: 'Dec 2026',
        comment: {
          bn: 'ডিসপ্লেটা রোদেও একদম ক্লিয়ার দেখা যায়। ব্যাটারি ১০ দিন পরেও ৩৫% ছিল!',
          en: 'Display is razor sharp outdoors. Still had 35% battery left after 10 days!',
        },
      },
    ],
  },
  {
    id: 'lumina-arc-desk-lamp',
    category: 'smart-home',
    price: 4290,
    originalPrice: 5200,
    rating: 4.9,
    reviewCount: 138,
    stock: 24,
    image: './images/desk-lamp.jpg',
    badge: { bn: 'জনপ্রিয় গিফট', en: 'Top Gift' },
    tags: ['desk', 'smart-home', 'budget'],
    colors: [
      { id: 'walnut', name: { bn: 'ম্যাট ব্ল্যাক ও ওয়ালনাট', en: 'Matte Black & Walnut' }, hex: '#451a03' },
      { id: 'alabaster', name: { bn: 'ওয়ার্ম হোয়াইট', en: 'Warm Alabaster' }, hex: '#e2e8f0' },
    ],
    name: {
      bn: 'Lumina Arc Qi2 স্মার্ট ডেস্ক ল্যাম্প',
      en: 'Lumina Arc Qi2 Smart Desk Lamp',
    },
    tagline: {
      bn: 'আই-কেয়ার অটো-ডিমিং LED + ১৫W ম্যাগনেটিক ওয়্যারলেস চার্জার',
      en: 'Circadian eye-care LED + built-in 15W Qi2 magnetic wireless charger',
    },
    description: {
      bn: 'পড়াশোনা, কোডিং বা গভীর রাতের কাজের জন্য চোখের সুরক্ষায় তৈরি। দিনের আলো অনুযায়ী স্বয়ংক্রিয়ভাবে ব্রাইটনেস অ্যাডজাস্ট করে এবং বেসে থাকা Qi2 প্যাডে ফোন চার্জ দেয়।',
      en: 'Engineered for deep focus, coding, and reading. Auto-adjusts color temperature to match natural circadian rhythms while fast-charging your phone on its integrated Qi2 pad.',
    },
    highlights: {
      bn: [
        'CRI 97+ ফ্লিকার-ফ্রি চোখের জন্য নিরাপদ আলো',
        'বেসে বিল্ট-ইন ১৫W Qi2 / MagSafe ওয়্যারলেস চার্জার',
        'টাচ স্লাইডার ও স্মার্ট অটো-ব্রাইটনেস সেন্সর',
        'প্রিমিয়াম অ্যানোডাইজড অ্যালুমিনিয়াম ও ওয়ালনাট ফিনিশ',
      ],
      en: [
        'CRI 97+ flicker-free eye-care architectural lighting',
        'Integrated 15W Qi2 / MagSafe fast wireless charging pad',
        'Ambient light sensor + capacitive touch dimmer',
        'Anodized aluminum body with real walnut base accent',
      ],
    },
    specs: [
      { label: { bn: 'কালার টেম্পারেচার', en: 'Color Temp' }, value: '2700K – 6500K' },
      { label: { bn: 'ওয়্যারলেস আউটপুট', en: 'Wireless Pad' }, value: '15W Qi2 Certified' },
      { label: { bn: 'আয়ুষ্কাল', en: 'LED Lifespan' }, value: '50,000 Hours' },
      { label: { bn: 'পাওয়ার', en: 'Power' }, value: 'USB-C PD Included' },
    ],
    reviews: [
      {
        user: 'Sadia Karim',
        rating: 5,
        date: 'Dec 2026',
        comment: {
          bn: 'আমার পুরো ডেস্ক সেটআপের লুক বদলে গেছে! ওয়্যারলেস চার্জারটা দারুণ ফাস্ট।',
          en: 'Completely elevated my work-from-home desk. Warm lighting is easy on the eyes.',
        },
      },
    ],
  },
  {
    id: 'keycraft-75-keyboard',
    category: 'desk-tech',
    price: 7490,
    originalPrice: 8800,
    rating: 4.9,
    reviewCount: 97,
    stock: 11,
    image: './images/mech-keyboard.jpg',
    badge: { bn: 'ক্রিয়েটর চয়েস', en: 'Creator Choice' },
    tags: ['desk', 'bestseller', 'productivity'],
    colors: [
      { id: 'chalk', name: { bn: 'চক হোয়াইট ও এমেরাল্ড', en: 'Chalk & Emerald' }, hex: '#cbd5e1' },
      { id: 'carbon', name: { bn: 'কার্বন ডার্ক', en: 'Carbon Dark' }, hex: '#1e293b' },
    ],
    name: {
      bn: 'KeyCraft 75% লো-প্রোফাইল মেকানিক্যাল কিবোর্ড',
      en: 'KeyCraft 75% Low-Profile Mechanical Keyboard',
    },
    tagline: {
      bn: 'ট্রাই-মোড ওয়্যারলেস, সাইলেন্ট ট্যাকটাইল সুইচ ও CNC ভলিউম নব',
      en: 'Tri-mode wireless, hot-swap silent tactile switches & aluminum knob',
    },
    description: {
      bn: 'ডেভেলপার, ডিজাইনার ও রাইটারদের জন্য আল্ট্রা-স্লিম মেকানিক্যাল কিবোর্ড। একসাথে ৩টি ডিভাইস (Mac, Windows, iPad) কানেক্ট করা যায় এবং ব্যাটারি চলে ২০০ ঘণ্টা পর্যন্ত।',
      en: 'Built for developers, creators, and writers. Connects seamlessly across 3 devices (Mac, Windows, iPad) with crisp low-profile tactile switches and a machined aluminum media knob.',
    },
    highlights: {
      bn: [
        'ব্লুটুথ ৫.৪, ২.৪GHz ডঙ্গল ও USB-C ট্রাই-মোড কানেক্টিভিটি',
        'হট-সোয়াপেবল সাইলেন্ট প্রি-লুবড ট্যাকটাইল সুইচ',
        'প্রোগ্রামেবল CNC অ্যালুমিনিয়াম রোটারি ভলিউম নব',
        'Mac ও Windows দুই লেআউটের এক্সট্রা কিক্যাপস',
      ],
      en: [
        'Tri-mode connectivity: Bluetooth 5.4, 2.4GHz & USB-C',
        'Hot-swappable factory-lubed silent tactile switches',
        'Programmable CNC aluminum rotary volume knob',
        'Dual Mac & Windows keycaps included in box',
      ],
    },
    specs: [
      { label: { bn: 'লেআউট', en: 'Layout' }, value: '75% Compact (84 Keys)' },
      { label: { bn: 'ব্যাটারি', en: 'Battery' }, value: '4000mAh (Up to 200h)' },
      { label: { bn: 'ফ্রেম', en: 'Chassis' }, value: 'CNC Aluminum Top' },
      { label: { bn: 'ব্যাকলাইট', en: 'Backlight' }, value: 'White & Soft RGB' },
    ],
    reviews: [
      {
        user: 'মাহমুদুল হাসান',
        rating: 5,
        date: 'Dec 2026',
        comment: {
          bn: 'টাইপিং সাউন্ডটা একদম ক্রিমি আর স্মুথ! অফিসের কাজে সেরা ইনভেস্টমেন্ট।',
          en: 'Creamy, quiet typing sound and zero lag on 2.4GHz. Worth every taka.',
        },
      },
    ],
  },
  {
    id: 'pureflow-uvc-bottle',
    category: 'eco-wellness',
    price: 3250,
    originalPrice: 3990,
    rating: 4.7,
    reviewCount: 185,
    stock: 32,
    image: './images/smart-bottle.jpg',
    badge: { bn: 'ইকো সার্টিফায়েড', en: 'Eco Certified' },
    tags: ['eco', 'health', 'budget'],
    colors: [
      { id: 'sage', name: { bn: 'সেজ গ্রিন', en: 'Matte Sage' }, hex: '#4d7c6f' },
      { id: 'slate', name: { bn: 'মিডনাইট স্লেট', en: 'Midnight Slate' }, hex: '#334155' },
    ],
    name: {
      bn: 'PureFlow UV-C সেলফ-ক্লিনিং স্মার্ট ফ্লাস্ক',
      en: 'PureFlow UV-C Self-Cleaning Smart Flask',
    },
    tagline: {
      bn: '৬০ সেকেন্ডে ৯৯.৯% জীবাণু ধ্বংস + ২৪ ঘণ্টা ঠান্ডা ও ১২ ঘণ্টা গরম',
      en: 'Purifies 99.9% bacteria in 60s • 24h cold / 12h hot insulation',
    },
    description: {
      bn: 'ভ্রমণ, জিম বা অফিসে সবসময় বিশুদ্ধ পানি নিশ্চিত করুন। এর ক্যাপে থাকা UV-C LED প্রতি ২ ঘণ্টা পরপর অটো-স্টেরিলাইজ করে এবং পানির তাপমাত্রা LED রিংয়ে দেখায়।',
      en: 'Stay hydrated safely at the gym, office, or outdoors. Its UV-C LED cap neutralizes 99.9% of odor-causing bacteria in 60 seconds and reminds you to drink with a subtle glow ring.',
    },
    highlights: {
      bn: [
        '১ টাচে ৬০ সেকেন্ডে UV-C ওয়াটার পিউরিফিকেশন',
        'ডাবল-ওয়াল ৩১৬ মেডিক্যাল গ্রেড স্টেইনলেস স্টিল',
        'পানির তাপমাত্রা ও হাইড্রেশন রিমাইন্ডার LED রিং',
        'এক চার্জে ৩০ দিন ব্যাটারি (USB-C চার্জিং)',
      ],
      en: [
        'One-tap 60-second UV-C sterilization mode',
        'Double-wall 316 medical-grade stainless steel',
        'Smart temperature & hydration reminder LED ring',
        '30-day battery life per USB-C charge',
      ],
    },
    specs: [
      { label: { bn: 'ধারণক্ষমতা', en: 'Capacity' }, value: '650 ml' },
      { label: { bn: 'ইনসুলেশন', en: 'Insulation' }, value: '24h Cold / 12h Hot' },
      { label: { bn: 'স্টেরিলাইজেশন', en: 'UV-C Output' }, value: '275nm Medical UV-C' },
      { label: { bn: 'ওজন', en: 'Weight' }, value: '340g BPA-Free' },
    ],
    reviews: [
      {
        user: 'ফারহানা আক্তার',
        rating: 5,
        date: 'Nov 2026',
        comment: {
          bn: 'বোতলে কখনো দুর্গন্ধ হয় না! রঙটা দেখতে অসম্ভব সুন্দর।',
          en: 'Zero bottle odor even after weeks of daily gym use. Love the matte sage finish!',
        },
      },
    ],
  },
  {
    id: 'solarix-commuter-pack',
    category: 'everyday-carry',
    price: 5490,
    originalPrice: 6800,
    rating: 4.8,
    reviewCount: 112,
    stock: 6,
    image: './images/backpack-solar.jpg',
    badge: { bn: 'সোলার টেক', en: 'Solar Tech' },
    tags: ['eco', 'travel', 'carry'],
    colors: [
      { id: 'charcoal', name: { bn: 'চারকোল ম্যাট', en: 'Matte Charcoal' }, hex: '#27272a' },
      { id: 'navy', name: { bn: 'ডিপ নেভি', en: 'Deep Navy' }, hex: '#1e3a5f' },
    ],
    name: {
      bn: 'Solarix Anti-Theft সোলার কমিউটার ব্যাকপ্যাক',
      en: 'Solarix Anti-Theft Solar Commuter Pack',
    },
    tagline: {
      bn: 'ওয়াটারপ্রুফ ১৬" ল্যাপটপ সেফটি + ইন্টিগ্রেটেড সোলার USB-C চার্জিং',
      en: 'Waterproof 16" laptop vault + integrated solar USB-C charging strip',
    },
    description: {
      bn: 'রিসাইকেলড ওয়াটারপ্রুফ ব্যালিস্টিক ফ্যাব্রিক দিয়ে তৈরি। চলার পথে সূর্যের আলো থেকেই ফোন বা পাওয়ারব্যাংক চার্জ করুন, সাথে হিডেন অ্যান্টি-থেফট পকেট ও TSA লক।',
      en: 'Built from recycled waterproof technical fabric with an ultra-slim integrated solar strip for charging on the move. Features hidden anti-theft passport pockets and 16" suspended laptop protection.',
    },
    highlights: {
      bn: [
        '১০W হাই-এফিশিয়েন্সি ওয়েদারপ্রুফ সোলার প্যানেল স্ট্রিপ',
        '১৬ ইঞ্চি ল্যাপটপের জন্য শক-অ্যাবজর্বিং ভল্ট',
        'TSA লক ও হিডেন অ্যান্টি-থেফট ব্যাক পকেট',
        '১০০% ওয়াটার-রেজিস্ট্যান্ট YKK জিপার ও রিসাইকেলড ফ্যাব্রিক',
      ],
      en: [
        '10W weatherproof monocrystalline solar charging strip',
        'Shock-absorbing 16" laptop & tablet compartment',
        'Integrated TSA lock & hidden anti-theft back pocket',
        'Waterproof YKK zippers & recycled ballistic fabric',
      ],
    },
    specs: [
      { label: { bn: 'ক্যাপাসিটি', en: 'Volume' }, value: '24 Liters' },
      { label: { bn: 'ল্যাপটপ ফিট', en: 'Laptop Fit' }, value: 'Up to 16" MacBook/PC' },
      { label: { bn: 'সোলার আউটপুট', en: 'Solar Port' }, value: '10W USB-C Direct' },
      { label: { bn: 'ওজন', en: 'Weight' }, value: '1.05 kg' },
    ],
    reviews: [
      {
        user: 'Imran Chowdhury',
        rating: 5,
        date: 'Dec 2026',
        comment: {
          bn: 'অফিস আর কক্সবাজার ট্রিপ দুটোতেই দারুণ পারফর্ম করেছে। বৃষ্টিতে এক ফোঁটাও পানি ঢোকেনি।',
          en: 'Survived a heavy Dhaka downpour completely dry. Sleek enough for boardrooms.',
        },
      },
    ],
  },
  {
    id: 'zenmist-ceramic-diffuser',
    category: 'smart-home',
    price: 3690,
    originalPrice: 4500,
    rating: 4.8,
    reviewCount: 89,
    stock: 15,
    image: './images/aroma-diffuser.jpg',
    badge: { bn: 'হোম লাক্সারি', en: 'Home Luxury' },
    tags: ['smart-home', 'budget', 'eco'],
    colors: [
      { id: 'sand', name: { bn: 'হ্যান্ডক্রাফটেড সিরামিক', en: 'Handcrafted Ceramic' }, hex: '#d6d3d1' },
      { id: 'terracotta', name: { bn: 'ওয়ার্ম ক্লে', en: 'Warm Clay' }, hex: '#b45309' },
    ],
    name: {
      bn: 'ZenMist স্মার্ট সিরামিক অ্যারোমা ডিফিউজার',
      en: 'ZenMist Smart Ceramic Aroma Diffuser',
    },
    tagline: {
      bn: 'অ্যাপ কন্ট্রোলড আল্ট্রাসনিক মিস্ট ও অ্যাম্বিয়েন্ট স্লিপ লাইট',
      en: 'App-controlled ultrasonic cool mist & warm ambient sleep glow',
    },
    description: {
      bn: 'আপনার বেডরুম বা ওয়ার্কস্পেসে প্রশান্তির পরিবেশ তৈরি করুন। হ্যান্ডক্রাফটেড ম্যাট সিরামিক বডি, আল্ট্রা-সাইলেন্ট ২০dB অপারেশন এবং পানি শেষ হলে অটো শাট-অফ।',
      en: 'Transform your bedroom or studio into a calm sanctuary. Handcrafted matte ceramic dome with whisper-quiet 20dB misting, smart scheduling, and automatic waterless shut-off.',
    },
    highlights: {
      bn: [
        'হ্যান্ডক্রাফটেড ম্যাট সিরামিক ও ব্রাশড ব্রাস ডিটেইল',
        'আল্ট্রা-সাইলেন্ট (২০dB) আল্ট্রাসনিক কুল মিস্ট',
        'মোবাইল অ্যাপ সিডিউল ও ওয়ার্ম অ্যাম্বিয়েন্ট নাইট লাইট',
        '২টি অর্গানিক এসেনশিয়াল অয়েল ফ্রি (ল্যাভেন্ডার ও লেমনগ্রাস)',
      ],
      en: [
        'Handcrafted matte ceramic & brushed brass accent',
        'Whisper-quiet (20dB) ultrasonic cool mist diffusion',
        'App timer scheduling & warm dimmable night glow',
        'Includes 2 organic essential oils (Lavender & Lemongrass)',
      ],
    },
    specs: [
      { label: { bn: 'ট্যাংক', en: 'Tank' }, value: '200 ml (Up to 10h)' },
      { label: { bn: 'কভারেজ', en: 'Room Size' }, value: 'Up to 350 sq ft' },
      { label: { bn: 'শব্দ মাত্রা', en: 'Noise Level' }, value: '< 20 dB Silent' },
      { label: { bn: 'কানেক্টিভিটি', en: 'Smart Control' }, value: 'Wi-Fi / App / Touch' },
    ],
    reviews: [
      {
        user: 'নুসরাত জাহান',
        rating: 5,
        date: 'Dec 2026',
        comment: {
          bn: 'দেখতে একটা আর্ট পিসের মতো! ঘুমানোর আগে ল্যাভেন্ডার মিস্ট অসাধারণ লাগে।',
          en: 'Looks like a sculptural decor piece. The mist is super fine and silent.',
        },
      },
    ],
  },
  {
    id: 'brewgo-smart-espresso',
    category: 'eco-wellness',
    price: 5890,
    originalPrice: 6990,
    rating: 4.9,
    reviewCount: 74,
    stock: 4,
    image: './images/espresso-portable.jpg',
    badge: { bn: 'লিমিটেড স্টক', en: 'Limited Stock' },
    tags: ['travel', 'desk', 'bestseller'],
    colors: [
      { id: 'matte-black', name: { bn: 'ম্যাট এসপ্রেসো ব্ল্যাক', en: 'Matte Espresso Black' }, hex: '#18181b' },
      { id: 'steel', name: { bn: 'ব্রাশড স্টিল', en: 'Brushed Steel' }, hex: '#71717a' },
    ],
    name: {
      bn: 'BrewGo 20-Bar পোর্টেবল স্মার্ট এসপ্রেসো মেকার',
      en: 'BrewGo 20-Bar Portable Smart Espresso Maker',
    },
    tagline: {
      bn: 'সেলফ-হিটিং USB-C ট্রাভেল এসপ্রেসো—যেকোনো জায়গায় ক্যাফে-গ্রেড কফি',
      en: 'Self-heating USB-C portable espresso—rich café crema anywhere',
    },
    description: {
      bn: 'অফিস ডেস্ক, গাড়ি বা পাহাড়ের চূড়ায়—মাত্র ৩ মিনিটে ঠান্ডা পানি নিজেই ৯২°C গরম করে ২০-বার প্রেসারে তৈরি করে ঘন ক্রেমাযুক্ত এসপ্রেসো। গ্রাউন্ড কফি ও ক্যাপসুল দুইটাই সাপোর্ট করে।',
      en: 'Brew rich 20-bar café espresso at your desk, in your car, or on the trail. Self-heats cold water to 92°C in 3 minutes and works with both ground coffee and standard capsules.',
    },
    highlights: {
      bn: [
        '২০-বার প্রফেশনাল প্রেসার এক্সট্রাকশন ও রিচ ক্রেমা',
        'বিল্ট-ইন সেলফ-হিটিং (ঠান্ডা পানি ৩ মিনিটে ৯২°C)',
        'গ্রাউন্ড কফি ও Nespresso ক্যাপসুল ২-ইন-১ সাপোর্ট',
        '৭৫০০mAh ব্যাটারি + USB-C ফাস্ট চার্জিং',
      ],
      en: [
        '20-Bar high-pressure extraction for thick golden crema',
        'Self-heating chamber brings cold water to 92°C in 3 mins',
        '2-in-1 compatibility: Ground coffee & standard capsules',
        '7500mAh rechargeable battery via USB-C',
      ],
    },
    specs: [
      { label: { bn: 'প্রেসার', en: 'Pressure' }, value: '20 Bar Precision Pump' },
      { label: { bn: 'ব্যাটারি', en: 'Battery' }, value: '7500mAh (5 Hot Brews)' },
      { label: { bn: 'ওয়াটার ট্যাংক', en: 'Water Tank' }, value: '80 ml Stainless' },
      { label: { bn: 'ওজন', en: 'Weight' }, value: '620g Travel-Ready' },
    ],
    reviews: [
      {
        user: 'আশিকুর রহমান',
        rating: 5,
        date: 'Dec 2026',
        comment: {
          bn: 'কফি লাভারদের জন্য স্বপ্নের গ্যাজেট! অফিসে বসেই একদম ক্যাফের মতো এসপ্রেসো বানাই।',
          en: 'Dream gadget for coffee lovers! Pulls genuinely thick crema right at my desk.',
        },
      },
    ],
  },
];

export const promoCodes = {
  LAUNCH2027: { type: 'percent', value: 15, minOrder: 0, label: '15% OFF' },
  WELCOME500: { type: 'flat', value: 500, minOrder: 3000, label: '৳500 OFF' },
  FREESHIP: { type: 'freeship', value: 0, minOrder: 0, label: 'Free Shipping' },
};

export const initialDemoOrders = [
  {
    id: 'AK-2027-9041',
    createdAt: '2026-12-22T14:20:00Z',
    customer: {
      name: 'আরিয়ান আহমেদ',
      phone: '01711-202700',
      city: 'dhaka',
      address: 'বাড়ি ১৮, রোড ৭, ধানমন্ডি, ঢাকা',
    },
    paymentMethod: 'bkash',
    statusIndex: 2, // 0: Confirmed, 1: Packed, 2: Out for Delivery, 3: Delivered
    items: [
      {
        id: 'aurapods-ai-pro',
        name: { bn: 'AuraPods AI Pro (লাইভ অনুবাদ ইয়ারবাডস)', en: 'AuraPods AI Pro (Live Translate Earbuds)' },
        price: 6490,
        quantity: 1,
        color: 'Obsidian Black',
        image: './images/earbuds-ai.jpg',
      },
    ],
    subtotal: 6490,
    discount: 974,
    shipping: 0,
    total: 5516,
  },
  {
    id: 'AK-2027-8812',
    createdAt: '2026-12-20T09:45:00Z',
    customer: {
      name: 'Nadia Chowdhury',
      phone: '01819-445566',
      city: 'outside',
      address: 'Agrabad C/A, Chattogram',
    },
    paymentMethod: 'card',
    statusIndex: 3,
    items: [
      {
        id: 'lumina-arc-desk-lamp',
        name: { bn: 'Lumina Arc Qi2 স্মার্ট ডেস্ক ল্যাম্প', en: 'Lumina Arc Qi2 Smart Desk Lamp' },
        price: 4290,
        quantity: 1,
        color: 'Matte Black & Walnut',
        image: './images/desk-lamp.jpg',
      },
      {
        id: 'pureflow-uvc-bottle',
        name: { bn: 'PureFlow UV-C সেলফ-ক্লিনিং স্মার্ট ফ্লাস্ক', en: 'PureFlow UV-C Self-Cleaning Smart Flask' },
        price: 3250,
        quantity: 1,
        color: 'Matte Sage',
        image: './images/smart-bottle.jpg',
      },
    ],
    subtotal: 7540,
    discount: 0,
    shipping: 0,
    total: 7540,
  },
];
