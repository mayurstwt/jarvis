import WalletCard from '@/components/wallet/WalletCard'
import StockList from '@/components/market/StockList'
import TradingViewChart from '@/components/charts/TradingViewChart'
import HoldingsTable from '@/components/portfolio/HoldingsTable'

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Jarvis Trading</h1>
            <p className="text-zinc-500">AI-Powered Paper Trading Platform</p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-8">
            <WalletCard />
            <div className="p-6 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm">
              <h2 className="text-lg font-bold mb-4">Portfolio Summary</h2>
              <HoldingsTable />
            </div>
          </div>
          
          <div className="lg:col-span-2 space-y-8">
            <div className="p-6 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm">
              <h2 className="text-lg font-bold mb-4">Market Chart</h2>
              <TradingViewChart />
            </div>
            <div className="p-6 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm">
              <h2 className="text-lg font-bold mb-4">Market Watchlist</h2>
              <StockList />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
