import prisma from '@/lib/prisma'
import { TransactionType } from '@prisma/client'
import { Decimal } from '@prisma/client/runtime/library'

export class WalletManager {
  static async getBalance(userId: string) {
    const wallet = await prisma.wallet.findUnique({
      where: { userId },
    })
    return wallet?.balance || new Decimal(0)
  }

  static async deposit(userId: string, amount: number, description?: string) {
    if (amount <= 0) throw new Error('Amount must be positive')

    return await prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.update({
        where: { userId },
        data: {
          balance: {
            increment: amount,
          },
        },
      })

      await tx.transaction.create({
        data: {
          walletId: wallet.id,
          amount: new Decimal(amount),
          type: TransactionType.DEPOSIT,
          description: description || 'Deposit',
        },
      })

      return wallet
    })
  }

  static async withdraw(userId: string, amount: number, description?: string) {
    if (amount <= 0) throw new Error('Amount must be positive')

    return await prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.findUnique({
        where: { userId },
      })

      if (!wallet || wallet.balance.lt(amount)) {
        throw new Error('Insufficient funds')
      }

      const updatedWallet = await tx.wallet.update({
        where: { userId },
        data: {
          balance: {
            decrement: amount,
          },
        },
      })

      await tx.transaction.create({
        data: {
          walletId: wallet.id,
          amount: new Decimal(amount),
          type: TransactionType.WITHDRAWAL,
          description: description || 'Withdrawal',
        },
      })

      return updatedWallet
    })
  }

  static async processTrade(userId: string, amount: number, type: 'BUY' | 'SELL', description?: string) {
    return await prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.findUnique({
        where: { userId },
      })

      if (!wallet) throw new Error('Wallet not found')

      if (type === 'BUY' && wallet.balance.lt(amount)) {
        throw new Error('Insufficient funds for trade')
      }

      const updatedWallet = await tx.wallet.update({
        where: { userId },
        data: {
          balance: type === 'BUY' ? { decrement: amount } : { increment: amount },
        },
      })

      await tx.transaction.create({
        data: {
          walletId: wallet.id,
          amount: new Decimal(amount),
          type: type === 'BUY' ? TransactionType.TRADE_BUY : TransactionType.TRADE_SELL,
          description: description || `Trade ${type}`,
        },
      })

      return updatedWallet
    })
  }
}
