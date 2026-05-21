import prisma from '@/lib/prisma'
import { AuthService } from '@/lib/auth'
import { NextResponse, NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const userId = await AuthService.getUserIdFromRequest(req)
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const transactions = await prisma.transaction.findMany({
      where: {
        wallet: { userId }
      },
      orderBy: { createdAt: 'desc' },
      take: 20
    })

    return NextResponse.json(transactions)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
