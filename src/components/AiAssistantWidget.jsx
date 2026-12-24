import React, { useState } from 'react';
import { Bot, Send, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/translations';

export default function AiAssistantWidget() {
  const { lang, t, products, addToCart, isAiOpen, setIsAiOpen, setActiveProduct } = useStore();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: null,
      recs: [],
    },
  ]);

  const buildReply = (text) => {
    const q = text.toLowerCase();

    if (q.includes('promo') || q.includes('code') || q.includes('discount') || q.includes('ডিসকাউন্ট') || q.includes('কোড') || q.includes('ছাড়')) {
      return {
        text:
          lang === 'bn'
            ? 'আমাদের ২০২৭ অ্যাক্টিভ প্রোমো কোডসমূহ: "LAUNCH2027" (১৫% ছাড়), "WELCOME500" (৳৩,০০০+ অর্ডারে ৳৫০০ ছাড়), এবং "FREESHIP" (ফ্রি ডেলিভারি)!'
            : 'Active 2027 promo codes: "LAUNCH2027" (15% OFF), "WELCOME500" (৳500 off orders above ৳3,000), and "FREESHIP" (Free Express Delivery)!',
        recs: [],
      };
    }

    if (q.includes('5000') || q.includes('৫০০০') || q.includes('budget') || q.includes('gift') || q.includes('গিফট') || q.includes('কম')) {
      const picks = products.filter((p) => p.price <= 5000).slice(0, 3);
      return {
        text:
          lang === 'bn'
            ? '৳৫,০০০ বাজেটের মধ্যে আমাদের সবচেয়ে জনপ্রিয় ৩টি স্মার্ট পণ্য নিচে দেওয়া হলো:'
            : 'Here are our top-rated smart picks under ৳5,000:',
        recs: picks,
      };
    }

    if (q.includes('desk') || q.includes('office') || q.includes('অফিস') || q.includes('কাজ') || q.includes('keyboard')) {
      const picks = products
        .filter((p) => p.category === 'desk-tech' || p.tags?.includes('desk'))
        .slice(0, 3);
      return {
        text:
          lang === 'bn'
            ? 'আপনার অফিস ও ডেস্ক প্রোডাক্টিভিটি বাড়ানোর জন্য সেরা ২০২৭ গ্যাজেটসমূহ:'
            : 'Top 2027 upgrades for your office & desk productivity setup:',
        recs: picks,
      };
    }

    if (q.includes('watch') || q.includes('health') || q.includes('earbud') || q.includes('হেলথ') || q.includes('ওয়্যারেবল') || q.includes('অডিও')) {
      const picks = products
        .filter((p) => p.category === 'wearables' || p.category === 'eco-wellness')
        .slice(0, 3);
      return {
        text:
          lang === 'bn'
            ? 'হেলথ, ফিটনেস ও AI অডিওর জন্য আমাদের ফ্ল্যাগশিপ কালেকশন:'
            : 'Our flagship AI wearables & smart wellness picks:',
        recs: picks,
      };
    }

    const picks = [...products].sort((a, b) => b.rating - a.rating).slice(0, 2);
    return {
      text:
        lang === 'bn'
          ? 'আপনার জন্য আমাদের ২০২৭ সালের সবচেয়ে হাই-রেটেড ২টি বেস্টসেলার সাজেস্ট করছি:'
          : 'Here are our highest-rated 2027 bestsellers tailored for you:',
      recs: picks,
    };
  };

  const handleSend = (customText = null) => {
    const queryText = (customText ?? input).trim();
    if (!queryText) return;
    const reply = buildReply(queryText);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: queryText, recs: [] },
      { role: 'bot', text: reply.text, recs: reply.recs },
    ]);
    if (!customText) setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
      {isAiOpen ? (
        <div className="w-[calc(100vw-2rem)] sm:w-[380px] bg-white rounded-3xl shadow-2xl border border-orange-200/80 overflow-hidden flex flex-col max-h-[76dvh] sm:max-h-[540px] animate-fade-in-up">
          {/* Header */}
          <div className="hero-coral-grid px-5 py-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold">{t.ai.title}</h3>
                <p className="text-[11px] text-white/90 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> {t.ai.subtitle}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsAiOpen(false)}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FFF9F6]">
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#FF5416] text-white rounded-br-sm'
                      : 'bg-white border border-orange-100 text-slate-800 rounded-bl-sm'
                  }`}
                >
                  {msg.text || t.ai.welcome}
                </div>

                {msg.recs?.length > 0 && (
                  <div className="mt-2 space-y-2 w-full">
                    {msg.recs.map((prod) => (
                      <div
                        key={prod.id}
                        className="velora-card bg-white border border-orange-100 rounded-2xl p-2.5 flex items-center gap-2.5 shadow-xs"
                      >
                        <img
                          src={prod.image}
                          alt={prod.name[lang]}
                          onClick={() => setActiveProduct(prod)}
                          className="w-12 h-12 rounded-xl object-cover cursor-pointer shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p
                            onClick={() => setActiveProduct(prod)}
                            className="text-xs font-bold text-slate-900 truncate cursor-pointer hover:text-[#FF5416]"
                          >
                            {prod.name[lang]}
                          </p>
                          <p className="text-xs font-extrabold text-[#FF5416]">
                            {formatCurrency(prod.price, lang)}
                          </p>
                        </div>
                        <button
                          onClick={() => addToCart(prod, 1)}
                          className="px-2.5 py-1.5 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          {t.ai.addBtn}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {t.ai.quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="px-2.5 py-1.5 rounded-full bg-white border border-orange-200 hover:bg-[#FFF2EC] text-[#B93506] text-[11px] font-bold transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-orange-100 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.ai.placeholder}
              className="flex-1 px-3.5 py-2 text-xs sm:text-sm bg-[#FFF9F6] border border-orange-100 rounded-full focus:outline-none focus:border-[#FF5416]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white flex items-center justify-center shrink-0 cursor-pointer"
              aria-label="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsAiOpen(true)}
          className="group inline-flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white shadow-xl shadow-orange-500/35 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
          </span>
          <Bot className="w-5 h-5" />
          <span className="text-xs sm:text-sm font-extrabold">
            {lang === 'bn' ? 'আকাশ AI' : 'Akash AI'}
          </span>
        </button>
      )}
    </div>
  );
}
