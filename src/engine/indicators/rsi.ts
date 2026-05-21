export class RSI {
  static calculate(prices: number[], period: number = 14): number[] {
    if (prices.length <= period) return []

    const rsi: number[] = []
    let gains: number[] = []
    let losses: number[] = []

    for (let i = 1; i < prices.length; i++) {
      const difference = prices[i] - prices[i - 1]
      gains.push(Math.max(0, difference))
      losses.push(Math.max(0, -difference))
    }

    let avgGain = gains.slice(0, period).reduce((a, b) => a + b) / period
    let avgLoss = losses.slice(0, period).reduce((a, b) => a + b) / period

    rsi.push(100 - 100 / (1 + avgGain / (avgLoss || 1)))

    for (let i = period; i < gains.length; i++) {
      avgGain = (avgGain * (period - 1) + gains[i]) / period
      avgLoss = (avgLoss * (period - 1) + losses[i]) / period
      rsi.push(100 - 100 / (1 + avgGain / (avgLoss || 1)))
    }

    return rsi
  }
}
