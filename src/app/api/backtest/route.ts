import { MarketDataService } from '@/services/market-data.service'
import { ReplayEngine } from '@/engine/backtesting/replay-engine'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { symbol, days } = await req.json()
    const candles = await MarketDataService.getHistoricalData(symbol, days || 60)
    
    if (candles.length < 30) {
      return NextResponse.json({ error: 'Not enough historical data' }, { status: 400 })
    }

    const result = ReplayEngine.run(candles)
    return NextResponse.json(result)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
