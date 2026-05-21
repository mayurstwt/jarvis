import { describe, it, expect, vi } from 'vitest'
import { SignalGenerator, Signal } from '../signal-generator'
import { RSI } from '../../indicators/rsi'
import { MACD } from '../../indicators/macd'
import { SMA } from '../../indicators/sma'

describe('SignalGenerator', () => {
  it('should return HOLD if not enough data', () => {
    const prices = [1, 2, 3]
    const result = SignalGenerator.analyze(prices)
    expect(result).toBe(Signal.HOLD)
  })

  it('should return BUY signal when criteria met', () => {
    const prices = Array.from({ length: 40 }, (_, i) => 100 - i)
    
    // Mock RSI to be oversold (< 30)
    vi.spyOn(RSI, 'calculate').mockReturnValue([25])
    // Mock MACD to be bullish (macd > signal)
    vi.spyOn(MACD, 'calculate').mockReturnValue({
      macdLine: [1],
      signalLine: [0],
      histogram: [1]
    })
    // Mock SMA
    vi.spyOn(SMA, 'calculate').mockReturnValue([100])

    const result = SignalGenerator.analyze(prices)
    expect(result).toBe(Signal.BUY)
  })
})
