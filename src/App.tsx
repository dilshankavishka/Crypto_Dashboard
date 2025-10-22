import { useState, useEffect } from 'react';
import Header from './components/Header';
import CryptoTable from './components/CryptoTable';
import Footer from './components/Footer';

interface Crypto {
  id: string;
  market_cap_rank: number;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
}

const COINGECKO_API = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false';
const REFRESH_INTERVAL = 60000; // 60 seconds

function App() {
  const [cryptos, setCryptos] = useState<Crypto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const fetchCryptos = async () => {
    try {
      setError(null);
      const response = await fetch(COINGECKO_API);

      if (!response.ok) {
        throw new Error('Failed to fetch cryptocurrency data');
      }

      const data = await response.json();
      setCryptos(data);
      setLastUpdate(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCryptos();

    // Auto-refresh every 60 seconds
    const interval = setInterval(fetchCryptos, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-300">
            Top 10 Cryptocurrencies by Market Cap
          </h2>
          {lastUpdate && (
            <div className="text-sm text-slate-400">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </div>
          )}
        </div>

        <CryptoTable cryptos={cryptos} loading={loading} error={error} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
