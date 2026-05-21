import { Candle } from '@/types/market.types'
import { SignalGenerator, Signal } from '../strategy/signal-generator'

export interface BacktestResult {
  totalTrades: number
  wins: number
  losses: number
  profit: number
  profitPercent: number
  equityCurve: number[]
}

export class ReplayEngine {
  static run(candles: Candle[], initialBalance: number = 100000): BacktestResult {
    let balance = initialBalance
    let position: { entryPrice: number, quantity: number } | null = null
    let trades = 0
    let wins = 0
    let losses = 0
    const equityCurve: number[] = [balance]

    const prices = candles.map(c => c.close)

    for (let i = 30; i < prices.length; i++) {
      const currentPrices = prices.slice(0, i + 1)
      const signal = SignalGenerator.analyze(currentPrices)
      const price = prices[i]

      if (signal === Signal.BUY && !position) {
        const quantity = Math.floor(balance / price)
        if (quantity > 0) {
          position = { entryPrice: price, quantity }
          balance -= quantity * price
        }
      } else if (signal === Signal.SELL && position) {
        const profit = (price - position.entryPrice) * position.quantity
        balance += position.quantity * price
        trades++
        if (profit > 0) wins++
        else losses++
        position = null
      }
      
      const currentEquity = balance + (position ? position.quantity * price : 0)
      equityCurve.push(currentEquity)
    }

    // Close open position at the end
    if (position) {
      const finalPrice = prices[prices.length - 1]
      balance += position.quantity * finalPrice
      trades++
      position = null
      equityCurve.push(balance)
    }

    return {
      totalTrades: trades,
      wins,
      losses,
      profit: balance - initialBalance,
      profitPercent: ((balance - initialBalance) / initialBalance) * 100,
      equityCurve
    }
  }
}
