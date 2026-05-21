'use client'

import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'

interface Holding {
  id: string
  symbol: string
  quantity: number
  averagePrice: number
}

export default function HoldingsTable() {
  const [holdings, setHoldings] = useState<Holding[]>([])
  const [currentPrices, setCurrentPrices] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 1. Initial fetch of holdings
    fetch('/api/portfolio')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setHoldings(data)
        }
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })

    // 2. Connect to WebSocket for live prices
    const socket = io('http://localhost:3001')
    
    socket.on('market-update', (update: { symbol: string, price: number }) => {
      setCurrentPrices(prev => ({
        ...prev,
        [update.symbol]: update.price
      }))
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  if (loading) return <div>Loading holdings...</div>

  return (
    <div className="overflow-x-auto border rounded-lg">
      <table className="w-full text-left border-collapse">
        <thead className="bg-zinc-50 dark:bg-zinc-800">
          <tr>
            <th className="p-4 border-b font-medium text-sm">Symbol</th>
            <th className="p-4 border-b font-medium text-sm text-right">Qty</th>
            <th className="p-4 border-b font-medium text-sm text-right">Avg. Price</th>
            <th className="p-4 border-b font-medium text-sm text-right">LTP</th>
            <th className="p-4 border-b font-medium text-sm text-right">P&L</th>
          </tr>
        </thead>
        <tbody>
          {holdings.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-8 text-center text-zinc-500">No holdings yet</td>
            </tr>
          ) : (
            holdings.map(holding => {
              const ltp = currentPrices[holding.symbol] || Number(holding.averagePrice)
              const investment = holding.quantity * Number(holding.averagePrice)
              const currentValue = holding.quantity * ltp
              const pnl = currentValue - investment
              const pnlPercent = (pnl / investment) * 100
              const isPositive = pnl >= 0

              return (
                <tr key={holding.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors">
                  <td className="p-4 border-b font-bold">{holding.symbol}</td>
                  <td className="p-4 border-b text-right">{holding.quantity}</td>
                  <td className="p-4 border-b text-right text-zinc-500">₹{Number(holding.averagePrice).toFixed(2)}</td>
                  <td className="p-4 border-b text-right font-medium">₹{ltp.toFixed(2)}</td>
                  <td className={"p-4 border-b text-right font-bold " + (isPositive ? 'text-green-600' : 'text-red-600')}>
                    {isPositive ? '+' : ''}{pnl.toFixed(2)}
                    <span className="text-[10px] ml-1 opacity-80">({pnlPercent.toFixed(2)}%)</span>
                  </td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}
