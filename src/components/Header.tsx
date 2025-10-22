import { TrendingUp } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700 shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-3">
          <TrendingUp className="w-8 h-8 text-emerald-400" />
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Crypto Dashboard
          </h1>
        </div>
        <p className="text-center text-slate-400 mt-2 text-sm">
          Live cryptocurrency market data powered by CoinGecko
        </p>
      </div>
    </header>
  );
}
