import { FyersService } from '@/services/fyers.service'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const authUrl = await FyersService.generateAuthUrl()
    return NextResponse.json({ url: authUrl })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
