export class SMA {
  static calculate(prices: number[], period: number): number[] {
    if (prices.length < period) return []

    const sma: number[] = []
    for (let i = period - 1; i < prices.length; i++) {
      const window = prices.slice(i - period + 1, i + 1)
      const sum = window.reduce((a, b) => a + b, 0)
      sma.push(sum / period)
    }

    // Align with input prices
    return new Array(period - 1).fill(null).concat(sma)
  }
}
