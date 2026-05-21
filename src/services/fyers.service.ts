import { fyersModel } from 'fyers-api-v3'
import { redis } from '@/lib/redis'

export class FyersService {
  private static instance: any = null
  private static appId = process.env.FYERS_CLIENT_ID
  private static secretKey = process.env.FYERS_SECRET_KEY
  private static redirectUrl = process.env.FYERS_REDIRECT_URL

  static async getInstance() {
    if (this.instance) return this.instance

    const fyers = new fyersModel({
      path: "./logs",
      enableLogging: true
    })

    fyers.setAppId(this.appId)
    fyers.setRedirectUrl(this.redirectUrl)

    const accessToken = await redis.get('fyers_access_token') || process.env.FYERS_ACCESS_TOKEN
    if (accessToken) {
      fyers.setAccessToken(accessToken)
    }

    this.instance = fyers
    return fyers
  }

  static async generateAuthUrl() {
    const fyers = await this.getInstance()
    return fyers.generateAuthCode()
  }

  static async exchangeToken(authCode: string) {
    const fyers = await this.getInstance()
    const response = await fyers.generate_access_token({
      client_id: this.appId,
      secret_key: this.secretKey,
      auth_code: authCode
    })

    if (response.s === 'ok') {
      await redis.set('fyers_access_token', response.access_token)
      fyers.setAccessToken(response.access_token)
      return response.access_token
    } else {
      throw new Error(response.message || 'Failed to generate access token')
    }
  }

  static async getQuotes(symbols: string[]) {
    const fyers = await this.getInstance()
    // Symbols format for FYERS: NSE:RELIANCE-EQ
    const response = await fyers.getQuotes(symbols)
    if (response.s === 'ok') {
      return response.d
    }
    throw new Error('Failed to fetch quotes')
  }

  static async getHistory(symbol: string, from: string, to: string) {
    const fyers = await this.getInstance()
    const response = await fyers.getHistory({
      symbol,
      resolution: '1D',
      date_format: '1',
      range_from: from,
      range_to: to,
      cont_flag: '1'
    })

    if (response.s === 'ok') {
      return response.candles
    }
    throw new Error('Failed to fetch history')
  }
}
