import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Wallet, TrendingUp, ShieldCheck, PiggyBank } from 'lucide-react';

export default function LoginPage() {
  const { user, loginWithGoogle, loginWithFacebook, loginAsGuest } = useAuth();
  const navigate = useNavigate();
  const [guestName, setGuestName] = useState('');

  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-emerald-700 to-emerald-900 text-white">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center font-bold text-xl">H</div>
            <div>
              <div className="font-bold text-xl">Hisaab PK</div>
              <div className="text-emerald-200 text-xs">Apna paisa, apna hisaab</div>
            </div>
          </div>
          <h1 className="mt-16 text-4xl font-bold leading-tight">
            Manage your money the smart Pakistani way.
          </h1>
          <p className="mt-4 text-emerald-100 max-w-md">
            Track expenses in PKR, plan monthly budgets, monitor investments like PSX, mutual funds and gold,
            and stay on top of loans & credit card debt — all in one place.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-12">
          {[
            { icon: Wallet, title: 'Expense Tracking', desc: 'Categorize spending in PKR' },
            { icon: TrendingUp, title: 'Investments', desc: 'PSX, Sukuk, Gold & more' },
            { icon: PiggyBank, title: 'Smart Budgeting', desc: 'Monthly category limits' },
            { icon: ShieldCheck, title: 'Private & Secure', desc: 'Data stays on your device' },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-white/10 backdrop-blur rounded-xl p-4">
                <Icon className="w-5 h-5" />
                <div className="mt-2 font-semibold text-sm">{f.title}</div>
                <div className="text-xs text-emerald-100">{f.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-xl bg-emerald-700 flex items-center justify-center font-bold text-xl text-white">H</div>
            <div>
              <div className="font-bold text-xl text-slate-900">Hisaab PK</div>
              <div className="text-slate-500 text-xs">Apna paisa, apna hisaab</div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
          <p className="text-sm text-slate-500 mt-1">Sign in to continue managing your finances.</p>

          <div className="mt-8 space-y-3">
            <button
              onClick={loginWithGoogle}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 transition-colors"
            >
              <GoogleIcon />
              <span className="font-medium text-slate-700 text-sm">Continue with Google</span>
            </button>
            <button
              onClick={loginWithFacebook}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg bg-[#1877f2] hover:bg-[#0c63d4] text-white transition-colors"
            >
              <FacebookIcon />
              <span className="font-medium text-sm">Continue with Facebook</span>
            </button>
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-400">or try a demo</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Your name (e.g. Ali Raza)"
              value={guestName}
              onChange={(e: any) => setGuestName(e.target.value)}
              className="w-full px-3 py-3 text-sm border border-slate-300 rounded-lg outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            />
            <button
              onClick={() => loginAsGuest(guestName)}
              className="w-full px-4 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium"
            >
              Continue as Guest
            </button>
          </div>

          <p className="mt-8 text-[11px] text-slate-400 leading-relaxed text-center">
            By signing in you agree to our Terms & Privacy Policy. This is a demo build — social login is simulated and your data is stored locally on your device.
          </p>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3c-2 1.5-4.6 2.5-7.3 2.5-5.2 0-9.6-3.3-11.2-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4 5.5l6.3 5.3C41.7 36.6 44 30.9 44 24c0-1.3-.1-2.3-.4-3.5z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 5 3.66 9.13 8.44 9.88v-6.99h-2.54V12h2.54V9.8c0-2.51 1.49-3.89 3.77-3.89 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99C18.34 21.13 22 17 22 12z" />
    </svg>
  );
}
