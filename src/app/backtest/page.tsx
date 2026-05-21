'use client'

import { useState } from 'react'

export default function BacktestPage() {
  const [symbol, setSymbol] = useState('RELIANCE')
  const [days, setDays] = useState(60)
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const runBacktest = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/backtest', {
        method: 'POST',
        body: JSON.stringify({ symbol, days }),
        headers: { 'Content-Type': 'application/json' }
      })
      const data = await res.json()
      setResult(data)
    } catch (e) {
      alert('Backtest failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">Strategy Backtester</h1>
      
      <div className="flex gap-4 p-6 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm">
        <div className="flex-1">
          <label className="block text-sm font-medium mb-1">Stock Symbol</label>
          <input 
            value={symbol} 
            onChange={e => setSymbol(e.target.value.toUpperCase())}
            className="w-full p-2 border rounded-lg bg-transparent"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium mb-1">Days of History</label>
          <input 
            type="number"
            value={days} 
            onChange={e => setDays(Number(e.target.value))}
            className="w-full p-2 border rounded-lg bg-transparent"
          />
        </div>
        <div className="flex items-end">
          <button 
            onClick={runBacktest}
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Running...' : 'Run Test'}
          </button>
        </div>
      </div>

      {result && !result.error && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm">
            <p className="text-xs text-zinc-500 uppercase font-bold">Profit</p>
            <p className={"text-2xl font-bold " + (result.profit >= 0 ? 'text-green-600' : 'text-red-600')}>
              ₹{result.profit.toFixed(2)}
            </p>
          </div>
          <div className="p-4 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm">
            <p className="text-xs text-zinc-500 uppercase font-bold">Return %</p>
            <p className={"text-2xl font-bold " + (result.profitPercent >= 0 ? 'text-green-600' : 'text-red-600')}>
              {result.profitPercent.toFixed(2)}%
            </p>
          </div>
          <div className="p-4 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm">
            <p className="text-xs text-zinc-500 uppercase font-bold">Total Trades</p>
            <p className="text-2xl font-bold">{result.totalTrades}</p>
          </div>
          <div className="p-4 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm">
            <p className="text-xs text-zinc-500 uppercase font-bold">Win Rate</p>
            <p className="text-2xl font-bold">
              {((result.wins / result.totalTrades) * 100 || 0).toFixed(1)}%
            </p>
          </div>
        </div>
      )}

      {result?.error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg border border-red-200">
          {result.error}
        </div>
      )}
    </div>
  )
}
