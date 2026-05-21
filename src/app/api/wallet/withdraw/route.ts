import { WalletManager } from '@/engine/execution/wallet-manager'
import { AuthService } from '@/lib/auth'
import { NextResponse, NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const userId = await AuthService.getUserIdFromRequest(req)
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { amount, description } = await req.json()
    if (!amount || amount <= 0) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 })
    }

    const wallet = await WalletManager.withdraw(userId, Number(amount), description)
    return NextResponse.json(wallet)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
