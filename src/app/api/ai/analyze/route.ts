import { GeminiService } from '@/engine/ai/gemini'
import { NewsService } from '@/services/news/news.service'
import { NextResponse } from 'next/server'

const GEMINI_API_KEY = process.env.GOOGLE_GEMINI_API_KEY || ''

export async function POST(req: Request) {
  if (!GEMINI_API_KEY) {
    return NextResponse.json({ error: 'Gemini API key not configured' }, { status: 500 })
  }

  try {
    const { symbol, price, signal } = await req.json()
    
    // Fetch news for context
    const newsArticles = await NewsService.getTopHeadlines('business')
    const headlines = newsArticles.slice(0, 5).map(a => a.title)

    const service = new GeminiService(GEMINI_API_KEY)
    const analysis = await service.analyzeStock(symbol, price, signal, headlines)
    
    return NextResponse.json({ analysis })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
