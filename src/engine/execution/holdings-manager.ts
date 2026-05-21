import prisma from '@/lib/prisma'
import { Decimal } from '@prisma/client/runtime/library'

export class HoldingsManager {
  static async getHoldings(userId: string) {
    return await prisma.holding.findMany({
      where: { userId },
    })
  }

  static async updateHolding(
    tx: any,
    userId: string,
    symbol: string,
    quantity: number,
    price: number,
    type: 'BUY' | 'SELL'
  ) {
    const existingHolding = await tx.holding.findUnique({
      where: {
        userId_symbol: { userId, symbol },
      },
    })

    if (type === 'BUY') {
      if (existingHolding) {
        const totalQuantity = existingHolding.quantity + quantity
        const totalCost = new Decimal(existingHolding.quantity)
          .mul(existingHolding.averagePrice)
          .add(new Decimal(quantity).mul(price))
        const newAveragePrice = totalCost.div(totalQuantity)

        return await tx.holding.update({
          where: { id: existingHolding.id },
          data: {
            quantity: totalQuantity,
            averagePrice: newAveragePrice,
          },
        })
      } else {
        return await tx.holding.create({
          data: {
            userId,
            symbol,
            quantity,
            averagePrice: new Decimal(price),
          },
        })
      }
    } else {
      // SELL
      if (!existingHolding || existingHolding.quantity < quantity) {
        throw new Error('Insufficient holdings')
      }

      const newQuantity = existingHolding.quantity - quantity
      if (newQuantity === 0) {
        return await tx.holding.delete({
          where: { id: existingHolding.id },
        })
      } else {
        return await tx.holding.update({
          where: { id: existingHolding.id },
          data: {
            quantity: newQuantity,
          },
        })
      }
    }
  }
}
