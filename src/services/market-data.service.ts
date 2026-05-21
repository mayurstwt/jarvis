import { Stock, Candle } from '@/types/market.types'
import { FyersService } from './fyers.service'

export class MarketDataService {
  private static stocks: Stock[] = [
    { symbol: 'RELIANCE', name: 'Reliance Industries', exchange: 'NSE', price: 2500, change: 0, changePercent: 0 },
    { symbol: 'TCS', name: 'Tata Consultancy Services', exchange: 'NSE', price: 3500, change: 0, changePercent: 0 },
    { symbol: 'INFY', name: 'Infosys', exchange: 'NSE', price: 1500, change: 0, changePercent: 0 },
    { symbol: 'HDFCBANK', name: 'HDFC Bank', exchange: 'NSE', price: 1600, change: 0, changePercent: 0 },
    { symbol: 'ICICIBANK', name: 'ICICI Bank', exchange: 'NSE', price: 900, change: 0, changePercent: 0 },
  ]

  private static toFyersSymbol(symbol: string) {
    return `NSE:${symbol}-EQ`
  }

  static async getStocks(): Promise<Stock[]> {
    try {
      const fyersSymbols = this.stocks.map(s => this.toFyersSymbol(s.symbol))
      const quotes = await FyersService.getQuotes(fyersSymbols)
      
      return this.stocks.map(stock => {
        const quote = quotes.find((q: any) => q.v.symbol === this.toFyersSymbol(stock.symbol))
        if (quote) {
          return {
            ...stock,
            price: quote.v.lp,
            change: quote.v.ch,
            changePercent: quote.v.chp
          }
        }
        return stock
      })
    } catch (error) {
      console.warn('FYERS API failed, falling back to mock data')
      return this.stocks.map(stock => ({
        ...stock,
        price: stock.price + (Math.random() - 0.5) * 10
      }))
    }
  }

  static async getPrice(symbol: string): Promise<number> {
    try {
      const quotes = await FyersService.getQuotes([this.toFyersSymbol(symbol)])
      if (quotes && quotes[0]) {
        return quotes[0].v.lp
      }
      throw new Error('Price not found')
    } catch (error) {
      const stock = this.stocks.find(s => s.symbol === symbol)
      if (!stock) throw new Error('Stock not found')
      return stock.price + (Math.random() - 0.5) * 10
    }
  }

  static async getHistoricalData(symbol: string, days: number = 30): Promise<Candle[]> {
    try {
      const to = new Date().toISOString().split('T')[0]
      const from = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      
      const candles = await FyersService.getHistory(this.toFyersSymbol(symbol), from, to)
      
      return candles.map((c: any) => ({
        timestamp: new Date(c[0] * 1000),
        open: c[1],
        high: c[2],
        low: c[3],
        close: c[4],
        volume: c[5]
      }))
    } catch (error) {
      const mockCandles: Candle[] = []
      let currentPrice = 1000 + Math.random() * 1000
      const now = new Date()

      for (let i = days; i > 0; i--) {
        const timestamp = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
        const open = currentPrice
        const high = open + Math.random() * 20
        const low = open - Math.random() * 20
        const close = (high + low) / 2
        const volume = Math.floor(Math.random() * 1000000)
        
        mockCandles.push({ timestamp, open, high, low, close, volume })
        currentPrice = close
      }

      return mockCandles
    }
  }
}
