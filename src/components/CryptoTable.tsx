import { useState, useMemo } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Search } from 'lucide-react';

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

interface CryptoTableProps {
  cryptos: Crypto[];
  loading: boolean;
  error: string | null;
}

type SortField = 'market_cap_rank' | 'current_price' | 'price_change_percentage_24h' | 'market_cap' | 'total_volume';
type SortDirection = 'asc' | 'desc';

export default function CryptoTable({ cryptos, loading, error }: CryptoTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('market_cap_rank');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Filter and sort cryptos
  const filteredAndSortedCryptos = useMemo(() => {
    let filtered = cryptos.filter(crypto =>
      crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );

    filtered.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      const multiplier = sortDirection === 'asc' ? 1 : -1;
      return (aValue > bValue ? 1 : -1) * multiplier;
    });

    return filtered;
  }, [cryptos, searchTerm, sortField, sortDirection]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const formatNumber = (num: number, decimals: number = 2) => {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  };

  const formatLargeNumber = (num: number) => {
    if (num >= 1e9) {
      return `$${(num / 1e9).toFixed(2)}B`;
    }
    if (num >= 1e6) {
      return `$${(num / 1e6).toFixed(2)}M`;
    }
    return `$${formatNumber(num, 0)}`;
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-4 h-4 opacity-50" />;
    }
    return sortDirection === 'asc' ?
      <ArrowUp className="w-4 h-4 text-emerald-400" /> :
      <ArrowDown className="w-4 h-4 text-emerald-400" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-slate-700 rounded-full"></div>
          <div className="w-16 h-16 border-4 border-emerald-400 rounded-full animate-spin border-t-transparent absolute top-0 left-0"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-900/20 border border-red-500 rounded-lg p-6 text-center">
        <p className="text-red-400 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search cryptocurrencies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-12 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto bg-slate-800/50 rounded-lg border border-slate-700">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700">
              <th
                onClick={() => handleSort('market_cap_rank')}
                className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  Rank
                  <SortIcon field="market_cap_rank" />
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Coin
              </th>
              <th
                onClick={() => handleSort('current_price')}
                className="px-6 py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center justify-end gap-2">
                  Price
                  <SortIcon field="current_price" />
                </div>
              </th>
              <th
                onClick={() => handleSort('price_change_percentage_24h')}
                className="px-6 py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center justify-end gap-2">
                  24h Change
                  <SortIcon field="price_change_percentage_24h" />
                </div>
              </th>
              <th
                onClick={() => handleSort('market_cap')}
                className="px-6 py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center justify-end gap-2">
                  Market Cap
                  <SortIcon field="market_cap" />
                </div>
              </th>
              <th
                onClick={() => handleSort('total_volume')}
                className="px-6 py-4 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider cursor-pointer hover:bg-slate-700/50 transition-colors"
              >
                <div className="flex items-center justify-end gap-2">
                  Volume (24h)
                  <SortIcon field="total_volume" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {filteredAndSortedCryptos.map((crypto) => (
              <tr
                key={crypto.id}
                className="hover:bg-slate-700/30 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-slate-400 font-medium">
                    #{crypto.market_cap_rank}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img
                      src={crypto.image}
                      alt={crypto.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <div className="text-white font-semibold">{crypto.name}</div>
                      <div className="text-slate-400 text-sm uppercase">{crypto.symbol}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-white font-medium">
                  ${formatNumber(crypto.current_price)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <span
                    className={`font-semibold ${
                      crypto.price_change_percentage_24h >= 0
                        ? 'text-emerald-400'
                        : 'text-red-400'
                    }`}
                  >
                    {crypto.price_change_percentage_24h >= 0 ? '+' : ''}
                    {formatNumber(crypto.price_change_percentage_24h)}%
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-slate-300">
                  {formatLargeNumber(crypto.market_cap)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-slate-300">
                  {formatLargeNumber(crypto.total_volume)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {filteredAndSortedCryptos.map((crypto) => (
          <div
            key={crypto.id}
            className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-emerald-500/50 transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-medium text-sm">
                  #{crypto.market_cap_rank}
                </span>
                <img
                  src={crypto.image}
                  alt={crypto.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <div className="text-white font-semibold">{crypto.name}</div>
                  <div className="text-slate-400 text-sm uppercase">{crypto.symbol}</div>
                </div>
              </div>
              <span
                className={`font-semibold ${
                  crypto.price_change_percentage_24h >= 0
                    ? 'text-emerald-400'
                    : 'text-red-400'
                }`}
              >
                {crypto.price_change_percentage_24h >= 0 ? '+' : ''}
                {formatNumber(crypto.price_change_percentage_24h)}%
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-slate-400 mb-1">Price</div>
                <div className="text-white font-medium">${formatNumber(crypto.current_price)}</div>
              </div>
              <div>
                <div className="text-slate-400 mb-1">Market Cap</div>
                <div className="text-white font-medium">{formatLargeNumber(crypto.market_cap)}</div>
              </div>
              <div className="col-span-2">
                <div className="text-slate-400 mb-1">Volume (24h)</div>
                <div className="text-white font-medium">{formatLargeNumber(crypto.total_volume)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAndSortedCryptos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400">No cryptocurrencies found matching your search.</p>
        </div>
      )}
    </div>
  );
}
