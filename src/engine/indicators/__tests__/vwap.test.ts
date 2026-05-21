import { describe, it, expect } from 'vitest'
import { VWAP } from '../vwap'

describe('VWAP', () => {
  it('should throw error if lengths do not match', () => {
    expect(() => VWAP.calculate([1, 2], [1])).toThrow()
  })

  it('should calculate VWAP correctly', () => {
    const prices = [10, 11, 12]
    const volumes = [100, 200, 300]
    const result = VWAP.calculate(prices, volumes)
    
    expect(result.length).toBe(3)
    expect(result[0]).toBe(10)
    expect(result[1]).toBe((10 * 100 + 11 * 200) / 300)
    expect(result[2]).toBe((10 * 100 + 11 * 200 + 12 * 300) / 600)
  })
})
