'use client'

import { useEffect, useState } from 'react'
import { Stock } from '@/types/market.types'
import { io } from 'socket.io-client'

export default function StockList() {
  const [stocks, setStocks] = useState<Stock[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initial fetch
    fetch('/api/stocks')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setStocks(data)
        }
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })

    // WebSocket connection
    const socket = io('http://localhost:3001')
    
    socket.on('market-update', (update: { symbol: string, price: number }) => {
      setStocks(prev => prev.map(stock => 
        stock.symbol === update.symbol 
          ? { ...stock, price: update.price } 
          : stock
      ))
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  const handleBuy = async (symbol: string, price: number) => {
    const qtyInput = window.prompt('Enter quantity', '1')
    if (!qtyInput) return
    const quantity = parseInt(qtyInput)

    try {
      const res = await fetch('/api/trades/buy', {
        method: 'POST',
        body: JSON.stringify({ symbol, quantity, price }),
        headers: { 'Content-Type': 'application/json' }
      })

      const data = await res.json()
      if (data.error) {
        alert('Error: ' + data.error)
      } else {
        alert('Trade successful!')
      }
    } catch (error) {
      alert('Failed to execute trade')
    }
  }

  const handleAnalyze = async (symbol: string, price: number) => {
    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        body: JSON.stringify({ symbol, price, signal: 'NEUTRAL' }),
        headers: { 'Content-Type': 'application/json' }
      })
      const data = await res.json()
      if (data.analysis) {
        alert(`Jarvis Analysis for ${symbol}:\n\n${data.analysis}`)
      } else {
        alert('Error: ' + (data.error || 'Failed to get analysis'))
      }
    } catch (error) {
      alert('Failed to connect to Jarvis')
    }
  }

  if (loading) return <div>Loading stocks...</div>

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {stocks.map(stock => (
        <div key={stock.symbol} className="p-4 border rounded-lg shadow-sm bg-white dark:bg-zinc-900">
          <div className="flex justify-between items-center">
            <h3 className="font-bold">{stock.symbol}</h3>
            <span className="text-sm text-zinc-500">{stock.exchange}</span>
          </div>
          <p className="text-2xl font-semibold">₹{stock.price.toFixed(2)}</p>
          <div className="mt-4 flex gap-2">
            <button 
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
              onClick={() => handleBuy(stock.symbol, stock.price)}
            >
              Buy
            </button>
            <button 
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm"
              onClick={() => handleAnalyze(stock.symbol, stock.price)}
            >
              Ask AI
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
