import { describe, it, expect, vi, beforeEach } from 'vitest'
import { PaperTrade } from '../paper-trade'
import { WalletManager } from '../wallet-manager'
import { HoldingsManager } from '../holdings-manager'
import prisma from '@/lib/prisma'
import { OrderType, OrderStatus } from '@prisma/client'

vi.mock('../wallet-manager')
vi.mock('../holdings-manager')

describe('PaperTrade', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should execute a successful buy trade', async () => {
    const mockOrder = { id: 'order1', status: OrderStatus.PENDING }
    // @ts-ignore
    prisma.$transaction.mockImplementation(async (callback) => {
      return callback({
        order: {
          create: vi.fn().mockResolvedValue(mockOrder),
          update: vi.fn().mockResolvedValue({ ...mockOrder, status: OrderStatus.COMPLETED })
        }
      })
    })

    const result = await PaperTrade.executeTrade('user1', 'INFY', 10, 1500, OrderType.BUY)
    
    expect(result.status).toBe(OrderStatus.COMPLETED)
    expect(WalletManager.processTrade).toHaveBeenCalled()
    expect(HoldingsManager.updateHolding).toHaveBeenCalled()
  })

  it('should handle failed trade and update order status', async () => {
    const mockOrder = { id: 'order1', status: OrderStatus.PENDING }
    // @ts-ignore
    prisma.$transaction.mockImplementation(async (callback) => {
      return callback({
        order: {
          create: vi.fn().mockResolvedValue(mockOrder),
          update: vi.fn()
        }
      })
    })

    vi.mocked(WalletManager.processTrade).mockRejectedValue(new Error('Insufficient funds'))

    await expect(PaperTrade.executeTrade('user1', 'INFY', 10, 1500, OrderType.BUY))
      .rejects.toThrow('Insufficient funds')
  })
})
