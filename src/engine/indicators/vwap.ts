export class VWAP {
  static calculate(prices: number[], volumes: number[]): number[] {
    if (prices.length !== volumes.length) throw new Error('Prices and volumes must have same length')
    if (prices.length === 0) return []

    const vwap: number[] = []
    let cumulativeVolume = 0
    let cumulativeTypicalPriceVolume = 0

    for (let i = 0; i < prices.length; i++) {
      cumulativeVolume += volumes[i]
      cumulativeTypicalPriceVolume += prices[i] * volumes[i]
      vwap.push(cumulativeTypicalPriceVolume / (cumulativeVolume || 1))
    }

    return vwap
  }
}
