import { NewsService } from '@/services/news/news.service'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const news = await NewsService.getTopHeadlines()
    return NextResponse.json(news)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch news' }, { status: 500 })
  }
}
