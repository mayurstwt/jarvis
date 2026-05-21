import { MarketDataService } from '@/services/market-data.service'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const stocks = await MarketDataService.getStocks()
    return NextResponse.json(stocks)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch stocks' }, { status: 500 })
  }
}
