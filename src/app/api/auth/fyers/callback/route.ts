import { FyersService } from '@/services/fyers.service'
import { NextResponse, NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const authCode = searchParams.get('auth_code')

  if (!authCode) {
    return NextResponse.json({ error: 'Auth code missing' }, { status: 400 })
  }

  try {
    await FyersService.exchangeToken(authCode)
    return NextResponse.redirect(new URL('/dashboard', req.url))
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
