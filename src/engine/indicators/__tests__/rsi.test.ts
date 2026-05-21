import { describe, it, expect } from 'vitest'
import { RSI } from '../rsi'

describe('RSI', () => {
  it('should return empty array if prices length is less than period', () => {
    const prices = [1, 2, 3]
    const result = RSI.calculate(prices, 14)
    expect(result).toEqual([])
  })

  it('should calculate RSI correctly', () => {
    // 15 prices for 14 period RSI (14 differences)
    const prices = [
      44.34, 44.09, 44.15, 43.61, 44.33, 44.83, 45.1, 45.42, 45.84, 46.08, 
      45.89, 46.03, 45.61, 46.28, 46.28
    ]
    const result = RSI.calculate(prices, 14)
    expect(result.length).toBe(1)
    expect(result[0]).toBeGreaterThan(0)
    expect(result[0]).toBeLessThan(100)
  })
})
