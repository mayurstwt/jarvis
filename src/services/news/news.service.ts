export interface NewsArticle {
  title: string
  description: string
  url: string
  source: string
  publishedAt: string
}

export class NewsService {
  private static API_KEY = process.env.NEWS_API_KEY || ''

  static async getTopHeadlines(category: string = 'business'): Promise<NewsArticle[]> {
    if (!this.API_KEY) {
      console.warn('News API Key missing, returning mock news')
      return [
        {
          title: 'Indian Markets Hit Record High',
          description: 'NSE Nifty and BSE Sensex rally on strong global cues.',
          url: '#',
          source: 'Market News',
          publishedAt: new Date().toISOString()
        },
        {
          title: 'Reliance Industries Announces Expansion',
          description: 'Jio Platforms to enter new markets with AI services.',
          url: '#',
          source: 'Financial Times',
          publishedAt: new Date().toISOString()
        }
      ]
    }

    try {
      const res = await fetch(`https://newsapi.org/v2/top-headlines?country=in&category=${category}&apiKey=${this.API_KEY}`)
      const data = await res.json()
      return data.articles.map((a: any) => ({
        title: a.title,
        description: a.description,
        url: a.url,
        source: a.source.name,
        publishedAt: a.publishedAt
      }))
    } catch (error) {
      console.error('Failed to fetch news:', error)
      return []
    }
  }
}
