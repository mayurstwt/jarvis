import { HoldingsManager } from '@/engine/execution/holdings-manager'
import { AuthService } from '@/lib/auth'
import { NextResponse, NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const userId = await AuthService.getUserIdFromRequest(req)
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const holdings = await HoldingsManager.getHoldings(userId)
    return NextResponse.json(holdings)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch portfolio' }, { status: 500 })
  }
}
