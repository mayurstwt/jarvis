import { jwtVerify } from 'jose'

const JWT_SECRET = process.env.JWT_SECRET || 'jarvis-fallback-secret-123'
const secret = new TextEncoder().encode(JWT_SECRET)

export async function verifyTokenEdge(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret)
    return payload as { userId: string }
  } catch (error) {
    return null
  }
}

export async function getUserIdFromRequest(req: any) {
  const token = req.cookies?.get('token')?.value || 
               (typeof req.headers.get === 'function' ? req.headers.get('Authorization')?.replace('Bearer ', '') : null)
  
  if (!token) return null
  
  const payload = await verifyTokenEdge(token)
  return payload ? payload.userId : null
}
