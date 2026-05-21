import { describe, it, expect } from 'vitest'
import { SMA } from '../sma'

describe('SMA', () => {
  it('should return empty array if prices length is less than period', () => {
    const prices = [1, 2, 3]
    const result = SMA.calculate(prices, 5)
    expect(result).toEqual([])
  })

  it('should calculate SMA correctly', () => {
    const prices = [1, 2, 3, 4, 5]
    const result = SMA.calculate(prices, 3)
    expect(result).toEqual([null, null, 2, 3, 4])
  })
})
