import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { NextRequest } from 'next/server'
import { jwtVerify, SignJWT } from 'jose'

const JWT_SECRET = process.env.JWT_SECRET || 'jarvis-fallback-secret-123'
const secret = new TextEncoder().encode(JWT_SECRET)

export class AuthService {
  static async hashPassword(password: string) {
    return await bcrypt.hash(password, 10)
  }

  static async comparePassword(password: string, hash: string) {
    return await bcrypt.compare(password, hash)
  }

  static generateToken(userId: string) {
    // We can still use jsonwebtoken for signing on server-side (Node.js)
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' })
  }

  static async verifyTokenEdge(token: string) {
    try {
      const { payload } = await jwtVerify(token, secret)
      return payload as { userId: string }
    } catch (error) {
      return null
    }
  }

  static async getUserIdFromRequest(req: Request | NextRequest) {
    const token = (req as any).cookies?.get('token')?.value || 
                 req.headers.get('Authorization')?.replace('Bearer ', '')
    
    if (!token) return null
    
    const payload = await this.verifyTokenEdge(token)
    return payload ? payload.userId : null
  }
}
