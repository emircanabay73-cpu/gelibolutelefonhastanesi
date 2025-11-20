import { NextRequest, NextResponse } from 'next/server'
import { verifyAdmin, initDB } from '@/lib/db'
import jwt from 'jsonwebtoken'

let dbInitialized = false
const initPromise = initDB().then(() => {
  dbInitialized = true
})

export async function POST(request: NextRequest) {
  try {
    if (!dbInitialized) {
      await initPromise
    }

    const body = await request.json()
    const { username, password } = body

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Kullanıcı adı ve şifre gerekli' },
        { status: 400 }
      )
    }

    const isValid = await verifyAdmin(username, password)

    if (!isValid) {
      return NextResponse.json(
        { error: 'Geçersiz kullanıcı adı veya şifre' },
        { status: 401 }
      )
    }

    const token = jwt.sign(
      { username },
      process.env.JWT_SECRET || 'your-secret-key-change-this',
      { expiresIn: '7d' }
    )

    const response = NextResponse.json({ success: true, token })
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error) {
    console.error('Giriş hatası:', error)
    return NextResponse.json(
      { error: 'Giriş yapılırken bir hata oluştu' },
      { status: 500 }
    )
  }
}

