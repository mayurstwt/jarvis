import { PaperTrade } from '@/engine/execution/paper-trade'
import { AuthService } from '@/lib/auth'
import { OrderType } from '@prisma/client'
import { NextResponse, NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const userId = await AuthService.getUserIdFromRequest(req)
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { symbol, quantity, price } = await req.json()
    const result = await PaperTrade.executeTrade(
      userId,
      symbol,
      quantity,
      price,
      OrderType.BUY
    )
    return NextResponse.json(result)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }
}
