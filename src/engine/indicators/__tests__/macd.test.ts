import { describe, it, expect } from 'vitest'
import { MACD } from '../macd'

describe('MACD', () => {
  it('should return null if prices length is less than slow period', () => {
    const prices = [1, 2, 3]
    const result = MACD.calculate(prices, 12, 26, 9)
    expect(result).toBeNull()
  })

  it('should calculate MACD correctly', () => {
    const prices = Array.from({ length: 30 }, (_, i) => 100 + i)
    const result = MACD.calculate(prices, 12, 26, 9)
    expect(result).not.toBeNull()
    expect(result?.macdLine.length).toBe(30)
    expect(result?.signalLine.length).toBe(30)
    expect(result?.histogram.length).toBe(30)
  })
})
