import { MarketDataService } from '@/services/market-data.service'
import { SignalGenerator, Signal } from './signal-generator'
import { PaperTrade } from '../execution/paper-trade'
import { OrderType } from '@prisma/client'
import { HoldingsManager } from '../execution/holdings-manager'

export class StrategyRunner {
  static async run(userId: string, symbol: string) {
    console.log(`Running strategy for ${symbol}...`)
    
    // 1. Get historical data (needed for indicators)
    const candles = await MarketDataService.getHistoricalData(symbol, 50)
    const prices = candles.map(c => c.close)

    // 2. Generate Signal
    const signal = SignalGenerator.analyze(prices)
    console.log(`Signal for ${symbol}: ${signal}`)

    if (signal === Signal.BUY) {
      const price = await MarketDataService.getPrice(symbol)
      try {
        await PaperTrade.executeTrade(userId, symbol, 1, price, OrderType.BUY)
        console.log(`Executed BUY for ${symbol} @ ${price}`)
      } catch (error: any) {
        console.error(`Failed to execute BUY: ${error.message}`)
      }
    } else if (signal === Signal.SELL) {
      const holdings = await HoldingsManager.getHoldings(userId)
      const holding = holdings.find(h => h.symbol === symbol)

      if (holding && holding.quantity > 0) {
        const price = await MarketDataService.getPrice(symbol)
        try {
          await PaperTrade.executeTrade(userId, symbol, holding.quantity, price, OrderType.SELL)
          console.log(`Executed SELL for ${symbol} @ ${price}`)
        } catch (error: any) {
          console.error(`Failed to execute SELL: ${error.message}`)
        }
      }
    }
  }
}
