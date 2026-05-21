import { describe, it, expect, vi, beforeEach } from 'vitest'
import { WalletManager } from '../wallet-manager'
import prisma from '@/lib/prisma'
import { Decimal } from '@prisma/client/runtime/library'

describe('WalletManager', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should get balance', async () => {
    const mockWallet = { balance: new Decimal(100) }
    // @ts-ignore
    prisma.wallet.findUnique.mockResolvedValue(mockWallet)

    const balance = await WalletManager.getBalance('user1')
    expect(balance.toNumber()).toBe(100)
  })

  it('should throw error for non-positive deposit', async () => {
    await expect(WalletManager.deposit('user1', 0)).rejects.toThrow('Amount must be positive')
    await expect(WalletManager.deposit('user1', -10)).rejects.toThrow('Amount must be positive')
  })

  it('should throw error for insufficient funds on withdrawal', async () => {
    const mockWallet = { balance: new Decimal(50) }
    // @ts-ignore
    prisma.$transaction.mockImplementation(async (callback) => {
      return callback({
        wallet: {
          findUnique: vi.fn().mockResolvedValue(mockWallet)
        }
      })
    })

    await expect(WalletManager.withdraw('user1', 100)).rejects.toThrow('Insufficient funds')
  })
})
