import { describe, it, expect, vi, beforeEach } from 'vitest'
import { StrategyRunner } from '../strategy-runner'
import { MarketDataService } from '@/services/market-data.service'
import { SignalGenerator, Signal } from '../signal-generator'
import { PaperTrade } from '../../execution/paper-trade'
import { HoldingsManager } from '../../execution/holdings-manager'

vi.mock('@/services/market-data.service')
vi.mock('../signal-generator')
vi.mock('../../execution/paper-trade')
vi.mock('../../execution/holdings-manager')

describe('StrategyRunner', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should execute buy trade when signal is BUY', async () => {
    vi.mocked(MarketDataService.getHistoricalData).mockResolvedValue([
      { timestamp: new Date(), open: 100, high: 110, low: 90, close: 105, volume: 1000 }
    ])
    vi.mocked(SignalGenerator.analyze).mockReturnValue(Signal.BUY)
    vi.mocked(MarketDataService.getPrice).mockResolvedValue(105)

    await StrategyRunner.run('user1', 'INFY')

    expect(PaperTrade.executeTrade).toHaveBeenCalledWith('user1', 'INFY', 1, 105, 'BUY')
  })

  it('should execute sell trade when signal is SELL and holding exists', async () => {
    vi.mocked(MarketDataService.getHistoricalData).mockResolvedValue([])
    vi.mocked(SignalGenerator.analyze).mockReturnValue(Signal.SELL)
    vi.mocked(HoldingsManager.getHoldings).mockResolvedValue([
      { id: '1', symbol: 'INFY', quantity: 10, userId: 'user1', averagePrice: 100, updatedAt: new Date() }
    ])
    vi.mocked(MarketDataService.getPrice).mockResolvedValue(110)

    await StrategyRunner.run('user1', 'INFY')

    expect(PaperTrade.executeTrade).toHaveBeenCalledWith('user1', 'INFY', 10, 110, 'SELL')
  })
})
