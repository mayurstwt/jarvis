import { WalletManager } from '@/engine/execution/wallet-manager'
import { AuthService } from '@/lib/auth'
import { NextResponse, NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  try {
    const userId = await AuthService.getUserIdFromRequest(req)
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const balance = await WalletManager.getBalance(userId)
    return NextResponse.json({ balance })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch balance' }, { status: 500 })
  }
}
