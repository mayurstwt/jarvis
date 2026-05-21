export interface Stock {
  symbol: string
  name: string
  exchange: 'NSE' | 'BSE'
  price: number
  change: number
  changePercent: number
}

export interface Candle {
  timestamp: Date
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface MarketState {
  prices: Record<string, number>
  lastUpdate: Date
}
