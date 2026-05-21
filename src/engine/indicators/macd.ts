export class MACD {
  static calculateEMA(prices: number[], period: number): number[] {
    const k = 2 / (period + 1)
    let ema = [prices[0]]
    for (let i = 1; i < prices.length; i++) {
      ema.push(prices[i] * k + ema[i - 1] * (1 - k))
    }
    return ema
  }

  static calculate(
    prices: number[],
    fastPeriod: number = 12,
    slowPeriod: number = 26,
    signalPeriod: number = 9
  ) {
    if (prices.length < slowPeriod) return null

    const fastEMA = this.calculateEMA(prices, fastPeriod)
    const slowEMA = this.calculateEMA(prices, slowPeriod)

    const macdLine = fastEMA.map((f, i) => f - slowEMA[i])
    const signalLine = this.calculateEMA(macdLine.slice(slowPeriod - 1), signalPeriod)
    
    // Align signal line with MACD line
    const alignedSignalLine = new Array(slowPeriod - 1).fill(null).concat(signalLine)
    const histogram = macdLine.map((m, i) => (alignedSignalLine[i] === null ? null : m - alignedSignalLine[i]!))

    return {
      macdLine,
      signalLine: alignedSignalLine,
      histogram,
    }
  }
}
