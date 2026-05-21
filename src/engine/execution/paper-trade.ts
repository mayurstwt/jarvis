import prisma from '@/lib/prisma'
import { WalletManager } from './wallet-manager'
import { HoldingsManager } from './holdings-manager'
import { OrderType, OrderStatus } from '@prisma/client'
import { Decimal } from '@prisma/client/runtime/library'
import { NotificationService } from '@/features/notifications/notification.service'

export class PaperTrade {
  static async executeTrade(
    userId: string,
    symbol: string,
    quantity: number,
    price: number,
    type: OrderType
  ) {
    if (quantity <= 0) throw new Error('Quantity must be positive')
    if (price <= 0) throw new Error('Price must be positive')

    const totalAmount = new Decimal(quantity).mul(price)

    return await prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          userId,
          symbol,
          quantity,
          price: new Decimal(price),
          type,
          status: OrderStatus.PENDING,
        },
      })

      try {
        await WalletManager.processTrade(
          userId,
          totalAmount.toNumber(),
          type === OrderType.BUY ? 'BUY' : 'SELL',
          `Trade ${type} ${quantity} ${symbol} @ ${price}`
        )

        await HoldingsManager.updateHolding(
          tx,
          userId,
          symbol,
          quantity,
          price,
          type === OrderType.BUY ? 'BUY' : 'SELL'
        )

        const completedOrder = await tx.order.update({
          where: { id: order.id },
          data: { status: OrderStatus.COMPLETED },
        })

        await NotificationService.notify(userId, {
          title: 'Trade Executed',
          message: `Successfully ${type.toLowerCase()}ed ${quantity} ${symbol} at ₹${price}`,
          type: 'SUCCESS'
        })

        return completedOrder
      } catch (error: any) {
        await tx.order.update({
          where: { id: order.id },
          data: { status: OrderStatus.FAILED },
        })

        await NotificationService.notify(userId, {
          title: 'Trade Failed',
          message: `Failed to ${type.toLowerCase()} ${symbol}: ${error.message}`,
          type: 'ERROR'
        })

        throw error
      }
    })
  }
}
