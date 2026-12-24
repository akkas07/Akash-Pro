import React, { useState } from 'react';
import { Award, Gift, Lock, Mail, Phone, Sparkles, User, UserPlus, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CustomerAuthModal() {
  const {
    lang,
    isAuthModalOpen,
    setIsAuthModalOpen,
    loginCustomer,
    registerCustomer,
    loginDemoCustomer,
    storeSettings,
  } = useStore();

  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [error, setError] = useState('');

  const [loginForm, setLoginForm] = useState({ identifier: '', password: '' });
  const [regForm, setRegForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    address: '',
  });

  if (!isAuthModalOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    const res = loginCustomer(loginForm);
    if (!res.ok) setError(res.message);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    if (!regForm.name.trim() || !regForm.phone.trim() || !regForm.email.trim() || regForm.password.length < 4) {
      setError(
        lang === 'bn'
          ? 'নাম, ফোন, ইমেইল এবং কমপক্ষে ৪ অক্ষরের পাসওয়ার্ড দিন।'
          : 'Please enter name, phone, email, and a password (min 4 chars).'
      );
      return;
    }
    const res = registerCustomer(regForm);
    if (!res.ok) setError(res.message);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto"
      onClick={() => setIsAuthModalOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl sm:rounded-3xl max-w-md w-full max-h-[92dvh] overflow-y-auto shadow-2xl border border-orange-100 animate-fade-in-up"
      >
        {/* Top Coral Banner */}
        <div className="hero-coral-grid px-6 py-5 text-white relative">
          <button
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-extrabold mb-2">
            <Gift className="w-3.5 h-3.5" />
            <span>
              {lang === 'bn'
                ? `নতুন অ্যাকাউন্টে +${storeSettings.signupBonusPoints} রিওয়ার্ড পয়েন্ট ফ্রি!`
                : `Get +${storeSettings.signupBonusPoints} Free Reward Points on Sign Up!`}
            </span>
          </div>
          <h2 className="text-xl font-extrabold">
            {mode === 'login'
              ? lang === 'bn'
                ? 'কাস্টমার লগইন প্যানেল'
                : 'Customer Login'
              : lang === 'bn'
                ? 'নতুন কাস্টমার অ্যাকাউন্ট'
                : 'Create Customer Account'}
          </h2>
          <p className="text-xs text-white/90 mt-0.5">
            {lang === 'bn'
              ? `প্রতি অর্ডারে ${storeSettings.rewardRatePercent}% রিওয়ার্ড পয়েন্ট অর্জন করুন (১ পয়েন্ট = ৳১)`
              : `Earn ${storeSettings.rewardRatePercent}% reward points on every purchase (1 pt = ৳1)`}
          </p>
        </div>

        <div className="p-6 space-y-4">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#FFF4EE] border border-orange-100">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                mode === 'login' ? 'bg-[#FF5416] text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              {lang === 'bn' ? 'লগইন করুন' : 'Sign In'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                mode === 'register' ? 'bg-[#FF5416] text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              {lang === 'bn' ? 'নতুন অ্যাকাউন্ট' : 'Register'}
            </button>
          </div>

          {error && (
            <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'ইমেইল অথবা মোবাইল নম্বর' : 'Email or Phone Number'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={loginForm.identifier}
                    onChange={(e) => setLoginForm({ ...loginForm, identifier: e.target.value })}
                    placeholder="ariyan@akash.com"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    placeholder="••••"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white font-extrabold text-sm shadow-md shadow-orange-500/25 transition-all active:scale-98 cursor-pointer"
              >
                {lang === 'bn' ? 'লগইন করুন' : 'Sign In to Account'}
              </button>

              {/* 1-click Demo Customer */}
              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={loginDemoCustomer}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>
                    {lang === 'bn'
                      ? '১ ক্লিকে ডেমো কাস্টমার লগইন (৪২৫ রিওয়ার্ড পয়েন্ট)'
                      : '1-Click Demo Customer Login (425 Reward Pts)'}
                  </span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'আপনার পূর্ণ নাম *' : 'Full Name *'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                    placeholder={lang === 'bn' ? 'যেমন: আকাশ ইসলাম' : 'e.g. Akash Islam'}
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'bn' ? 'মোবাইল *' : 'Phone *'}
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                      placeholder="017XXXXXXXX"
                      className="w-full pl-8 pr-2.5 py-2.5 text-xs sm:text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {lang === 'bn' ? 'পাসওয়ার্ড *' : 'Password *'}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={4}
                    value={regForm.password}
                    onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                    placeholder="••••"
                    className="w-full px-3 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'ইমেইল *' : 'Email *'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {lang === 'bn' ? 'ডেলিভারি ঠিকানা (ঐচ্ছিক)' : 'Delivery Address (Optional)'}
                </label>
                <input
                  type="text"
                  value={regForm.address}
                  onChange={(e) => setRegForm({ ...regForm, address: e.target.value })}
                  placeholder={lang === 'bn' ? 'বাসা, রোড, এলাকা' : 'House, Road, Area'}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FFF9F6] border border-orange-100 rounded-xl focus:outline-none focus:border-[#FF5416] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#FF5416] hover:bg-[#E64308] text-white font-extrabold text-sm shadow-md shadow-orange-500/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? `অ্যাকাউন্ট খুলুন ও +${storeSettings.signupBonusPoints} পয়েন্ট পান`
                    : `Create Account & Claim +${storeSettings.signupBonusPoints} Pts`}
                </span>
              </button>
            </form>
          )}

          {/* Reward Perks Footer */}
          <div className="p-3 rounded-2xl bg-[#FFF9F6] border border-orange-100 flex items-center gap-2.5 text-[11px] text-slate-600">
            <Award className="w-5 h-5 text-[#FF5416] shrink-0" />
            <span>
              {lang === 'bn'
                ? 'কেনাকাটার পর অর্জিত রিওয়ার্ড পয়েন্ট সরাসরি পরের অর্ডারে টাকা (৳) হিসেবে ছাড় নিতে পারবেন!'
                : 'Redeem your reward points directly at checkout as instant Taka (৳) cashback discounts!'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
