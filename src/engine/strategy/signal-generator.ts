import { RSI } from '../indicators/rsi'
import { MACD } from '../indicators/macd'
import { SMA } from '../indicators/sma'

export enum Signal {
  BUY = 'BUY',
  SELL = 'SELL',
  HOLD = 'HOLD',
}

export class SignalGenerator {
  static analyze(prices: number[]): Signal {
    if (prices.length < 30) return Signal.HOLD

    const rsiValues = RSI.calculate(prices, 14)
    const macdData = MACD.calculate(prices, 12, 26, 9)
    const sma20 = SMA.calculate(prices, 20)

    const lastRSI = rsiValues[rsiValues.length - 1]
    const lastMACD = macdData?.macdLine[macdData.macdLine.length - 1]
    const lastSignal = macdData?.signalLine[macdData.signalLine.length - 1]
    const lastSMA = sma20[sma20.length - 1]

    if (lastMACD === undefined || lastSignal === undefined || lastSMA === null) return Signal.HOLD

    // Simple strategy:
    // BUY if RSI < 30 (oversold) AND MACD > Signal
    if (lastRSI < 30 && lastMACD > lastSignal) {
      return Signal.BUY
    }

    // SELL if RSI > 70 (overbought) OR MACD < Signal
    if (lastRSI > 70 || lastMACD < lastSignal) {
      return Signal.SELL
    }

    return Signal.HOLD
  }
}
